import crypto from 'crypto';
import { execFileSync } from 'child_process';
import fs from 'fs';
import path from 'path';
import {
  CATEGORIES,
  generateRobotsTxt,
  generateSitemapXml,
  getAllValidRoutes,
  getToolBySlug,
} from '../src/data/toolsRegistry';
import { renderRouteToHtml } from '../src/ssrRender';
import { writeIconsAndManifestsToDir } from './generateIcons';

interface ManifestEntry {
  hash: string;
  lastmod: string;
}

type SitemapManifest = Record<string, ManifestEntry>;

const CATEGORY_SET = new Set(CATEGORIES.map((c) => `/${c.slug}`));

function getRouteSourceFiles(route: string): string[] {
  if (route === '/') return ['src/pages/HomePage.tsx', 'src/data/toolsRegistry.ts'];
  if (CATEGORY_SET.has(route)) return ['src/pages/CategoryHubPage.tsx', 'src/data/toolsRegistry.ts'];
  if (['/about', '/privacy-policy', '/terms-of-use', '/contact'].includes(route)) {
    return ['src/pages/LegalPages.tsx'];
  }
  const tool = getToolBySlug(route);
  if (!tool) return ['src/data/toolsRegistry.ts'];

  const categoryFileMap: Record<string, string[]> = {
    'text-tools': ['src/components/tools/TextTools.tsx', 'src/components/tools/ExtendedTextDevTools.tsx'],
    'creator-tools': ['src/components/tools/CreatorTools.tsx', 'src/components/tools/MediaAudioVideoTools.tsx'],
    'calculators': ['src/components/tools/CalculatorTools.tsx', 'src/components/tools/ExtendedCalcConverterTools.tsx'],
    'pdf-image-tools': ['src/components/tools/PdfImageTools.tsx', 'src/components/tools/ExtendedPdfImageTools.tsx'],
    'developer-tools': ['src/components/tools/DeveloperTools.tsx', 'src/components/tools/ExtendedTextDevTools.tsx'],
  };
  return [
    'src/pages/ToolPage.tsx',
    ...(categoryFileMap[tool.category] || []),
  ];
}

function getGitLastModDate(rootDir: string, files: string[]): string | null {
  if (!fs.existsSync(path.join(rootDir, '.git'))) return null;
  try {
    const out = execFileSync(
      'git',
      ['log', '-1', '--format=%cs', '--', ...files],
      { cwd: rootDir, encoding: 'utf-8', stdio: ['ignore', 'pipe', 'ignore'] }
    ).trim();
    return /^\d{4}-\d{2}-\d{2}$/.test(out) ? out : null;
  } catch {
    return null;
  }
}

function extractMainContentHash(html: string): string {
  const match = html.match(/<div id="root">([\s\S]*?)<\/div>\s*<script/i);
  const content = match ? match[1] : html;
  return crypto.createHash('sha256').update(content).digest('hex').slice(0, 16);
}

function loadManifest(manifestPath: string): SitemapManifest {
  if (!fs.existsSync(manifestPath)) return {};
  try {
    return JSON.parse(fs.readFileSync(manifestPath, 'utf-8')) as SitemapManifest;
  } catch {
    return {};
  }
}

function runPrerender() {
  const rootDir = process.cwd();
  const distDir = path.resolve(rootDir, 'dist');
  const publicDir = path.resolve(rootDir, 'public');
  const manifestPath = path.resolve(rootDir, 'scripts/sitemap-manifest.json');

  if (!fs.existsSync(publicDir)) {
    fs.mkdirSync(publicDir, { recursive: true });
  }

  // Generate all icons (icon.svg, PNGs 16/32/48/180/192/512, favicon.ico) and webmanifests in public/
  writeIconsAndManifestsToDir(publicDir);

  const robotsTxt = generateRobotsTxt();
  const prevManifest = loadManifest(manifestPath);
  const todayIso = new Date().toISOString().slice(0, 10);

  if (!fs.existsSync(distDir)) {
    const existingDates: Record<string, string> = {};
    for (const [route, entry] of Object.entries(prevManifest)) {
      existingDates[route] = entry.lastmod;
    }
    fs.writeFileSync(path.join(publicDir, 'robots.txt'), robotsTxt, 'utf-8');
    fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), generateSitemapXml(existingDates), 'utf-8');
    console.log('Synced public/ icons, manifests, robots.txt, and sitemap.xml.');
    return;
  }

  // Also ensure all icons and manifests are written directly into dist/
  writeIconsAndManifestsToDir(distDir);

  // Write Cloudflare _headers file so static edge asset serving sets exact Content-Type headers
  const headersContent = `/sitemap.xml
  Content-Type: application/xml; charset=UTF-8
  Cache-Control: public, max-age=3600

/robots.txt
  Content-Type: text/plain; charset=UTF-8
  Cache-Control: public, max-age=3600

/icon.svg
  Content-Type: image/svg+xml; charset=UTF-8
  Cache-Control: public, max-age=86400

/site.webmanifest
  Content-Type: application/manifest+json; charset=UTF-8
  Cache-Control: public, max-age=86400

/manifest.webmanifest
  Content-Type: application/manifest+json; charset=UTF-8
  Cache-Control: public, max-age=86400
`;
  fs.writeFileSync(path.join(distDir, '_headers'), headersContent, 'utf-8');
  fs.writeFileSync(path.join(publicDir, '_headers'), headersContent, 'utf-8');

  const templatePath = path.join(distDir, 'index.html');
  if (!fs.existsSync(templatePath)) {
    throw new Error('dist/index.html not found. Run vite build first.');
  }

  const templateHtml = fs.readFileSync(templatePath, 'utf-8');
  const routes = getAllValidRoutes();
  const nextManifest: SitemapManifest = {};
  const routeLastmod: Record<string, string> = {};

  for (const route of routes) {
    const { html } = renderRouteToHtml(templateHtml, route);
    const contentHash = extractMainContentHash(html);
    const gitDate = getGitLastModDate(rootDir, getRouteSourceFiles(route));
    const prev = prevManifest[route];

    // Prefer genuine Git commit date per page source; otherwise only bump lastmod when rendered content hash changes
    const resolvedLastmod =
      gitDate ||
      (prev && prev.hash === contentHash ? prev.lastmod : todayIso);

    nextManifest[route] = { hash: contentHash, lastmod: resolvedLastmod };
    routeLastmod[route] = resolvedLastmod;

    if (route === '/') {
      fs.writeFileSync(path.join(distDir, 'index.html'), html, 'utf-8');
    } else {
      const slug = route.replace(/^\/+/, '');
      const routeDir = path.join(distDir, slug);
      if (fs.existsSync(routeDir)) {
        fs.rmSync(routeDir, { recursive: true, force: true });
      }
      fs.writeFileSync(path.join(distDir, `${slug}.html`), html, 'utf-8');
    }
  }

  // Persist content-hash manifest and emit sitemap.xml & robots.txt to public/ and dist/
  fs.writeFileSync(manifestPath, JSON.stringify(nextManifest, null, 2) + '\n', 'utf-8');
  const sitemapXml = generateSitemapXml(routeLastmod);
  fs.writeFileSync(path.join(publicDir, 'robots.txt'), robotsTxt, 'utf-8');
  fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemapXml, 'utf-8');
  fs.writeFileSync(path.join(distDir, 'robots.txt'), robotsTxt, 'utf-8');
  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf-8');

  // Generate 404.html for Cloudflare Workers & static asset 404 handling
  const { html: notFoundHtml } = renderRouteToHtml(templateHtml, '/404-not-found');
  fs.writeFileSync(path.join(distDir, '404.html'), notFoundHtml, 'utf-8');

  console.log(
    `Prerendered ${routes.length} routes + 404.html + icons + manifests + sitemap.xml + robots.txt into dist/`
  );
}

runPrerender();

