import fs from 'fs';
import path from 'path';
import {
  generateRobotsTxt,
  generateSitemapXml,
  getAllValidRoutes,
} from '../src/data/toolsRegistry';
import { renderRouteToHtml } from '../src/ssrRender';

function runPrerender() {
  const rootDir = process.cwd();
  const distDir = path.resolve(rootDir, 'dist');
  const publicDir = path.resolve(rootDir, 'public');

  if (!fs.existsSync(publicDir)) {
    fs.mkdirSync(publicDir, { recursive: true });
  }

  const robotsTxt = generateRobotsTxt();
  const sitemapXml = generateSitemapXml();

  // Write robots.txt and sitemap.xml to public/
  fs.writeFileSync(path.join(publicDir, 'robots.txt'), robotsTxt, 'utf-8');
  fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemapXml, 'utf-8');

  if (!fs.existsSync(distDir)) {
    console.log('Synced public/robots.txt and public/sitemap.xml.');
    return;
  }

  // Write robots.txt and sitemap.xml to dist/
  fs.writeFileSync(path.join(distDir, 'robots.txt'), robotsTxt, 'utf-8');
  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf-8');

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
    `Prerendered ${routes.length} routes + 404.html + sitemap.xml + robots.txt into dist/`
  );
}

runPrerender();
