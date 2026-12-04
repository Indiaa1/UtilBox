import fs from 'fs';
import path from 'path';
import {
  generateRobotsTxt,
  generateSitemapXml,
  getAllValidRoutes,
} from '../src/data/toolsRegistry';
import { renderRouteToHtml } from '../src/ssrRender';
import { writeIconsAndManifestsToDir } from './generateIcons';

function runPrerender() {
  const rootDir = process.cwd();
  const distDir = path.resolve(rootDir, 'dist');
  const publicDir = path.resolve(rootDir, 'public');

  if (!fs.existsSync(publicDir)) {
    fs.mkdirSync(publicDir, { recursive: true });
  }

  // Generate all icons (icon.svg, PNGs 16/32/48/180/192/512, favicon.ico) and webmanifests in public/
  writeIconsAndManifestsToDir(publicDir);

  const robotsTxt = generateRobotsTxt();
  const sitemapXml = generateSitemapXml();

  // Write robots.txt and sitemap.xml to public/
  fs.writeFileSync(path.join(publicDir, 'robots.txt'), robotsTxt, 'utf-8');
  fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemapXml, 'utf-8');

  if (!fs.existsSync(distDir)) {
    console.log('Synced public/ icons, manifests, robots.txt, and sitemap.xml.');
    return;
  }

  // Also ensure all icons, manifests, robots.txt, and sitemap.xml are written directly into dist/
  writeIconsAndManifestsToDir(distDir);
  fs.writeFileSync(path.join(distDir, 'robots.txt'), robotsTxt, 'utf-8');
  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf-8');

  // Write Cloudflare _headers file so static edge asset serving also sets exact Content-Type headers
  const headersContent = `/robots.txt
  Content-Type: text/plain; charset=utf-8
  Cache-Control: public, max-age=3600

/sitemap.xml
  Content-Type: application/xml; charset=utf-8
  Cache-Control: public, max-age=3600

/icon.svg
  Content-Type: image/svg+xml; charset=utf-8
  Cache-Control: public, max-age=86400

/site.webmanifest
  Content-Type: application/manifest+json; charset=utf-8
  Cache-Control: public, max-age=86400

/manifest.webmanifest
  Content-Type: application/manifest+json; charset=utf-8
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

  for (const route of routes) {
    const { html } = renderRouteToHtml(templateHtml, route);
    if (route === '/') {
      fs.writeFileSync(path.join(distDir, 'index.html'), html, 'utf-8');
    } else {
      const slug = route.replace(/^\/+/, '');
      const routeDir = path.join(distDir, slug);
      fs.mkdirSync(routeDir, { recursive: true });
      fs.writeFileSync(path.join(routeDir, 'index.html'), html, 'utf-8');
      fs.writeFileSync(path.join(distDir, `${slug}.html`), html, 'utf-8');
    }
  }

  // Generate 404.html for Cloudflare Workers & static asset 404 handling
  const { html: notFoundHtml } = renderRouteToHtml(templateHtml, '/404-not-found');
  fs.writeFileSync(path.join(distDir, '404.html'), notFoundHtml, 'utf-8');

  console.log(
    `Prerendered ${routes.length} routes + 404.html + icons + manifests + sitemap.xml + robots.txt into dist/`
  );
}

runPrerender();
