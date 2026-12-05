import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';
import {generateRobotsTxt, generateSitemapXml} from './src/data/toolsRegistry';

const HEADERS_CONTENT = `/sitemap.xml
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

function loadRouteLastmodMap(): Record<string, string> {
  const manifestPath = path.resolve(__dirname, 'scripts/sitemap-manifest.json');
  if (!fs.existsSync(manifestPath)) return {};
  try {
    const parsed = JSON.parse(fs.readFileSync(manifestPath, 'utf-8')) as Record<
      string,
      { lastmod?: string }
    >;
    const dates: Record<string, string> = {};
    for (const [route, entry] of Object.entries(parsed)) {
      if (entry?.lastmod) dates[route] = entry.lastmod;
    }
    return dates;
  } catch {
    return {};
  }
}

function writeCrawlerFiles(targetDir: string): void {
  if (!fs.existsSync(targetDir)) {
    fs.mkdirSync(targetDir, {recursive: true});
  }
  const routeLastmod = loadRouteLastmodMap();
  fs.writeFileSync(path.join(targetDir, 'robots.txt'), generateRobotsTxt(), 'utf-8');
  fs.writeFileSync(
    path.join(targetDir, 'sitemap.xml'),
    generateSitemapXml(routeLastmod).trim() + '\n',
    'utf-8'
  );
  fs.writeFileSync(path.join(targetDir, '_headers'), HEADERS_CONTENT, 'utf-8');
}

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'generate-seo-crawler-files',
        buildStart(): void {
          writeCrawlerFiles(path.resolve(__dirname, 'public'));
        },
        closeBundle(error?: Error): void {
          if (error) return;
          writeCrawlerFiles(path.resolve(__dirname, 'dist'));
        },
      },
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
