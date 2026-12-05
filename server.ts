import express from 'express';
import fs from 'fs';
import path from 'path';

async function startServer() {
  const app = express();
  const PORT = 3000;
  const isProd = process.env.NODE_ENV === 'production';
  const rootDir = process.cwd();
  const distDir = path.resolve(rootDir, 'dist');
  const publicDir = path.resolve(rootDir, 'public');

  // Serve /robots.txt with exact text/plain; charset=UTF-8 header
  app.get(['/robots.txt', '/robots.txt/'], async (_req, res) => {
    res.setHeader('Content-Type', 'text/plain; charset=UTF-8');
    res.setHeader('Cache-Control', 'public, max-age=3600');
    const { generateRobotsTxt } = await import('./src/data/toolsRegistry.ts');
    res.status(200).send(generateRobotsTxt());
  });

  // Serve /sitemap.xml with exact application/xml; charset=UTF-8 header
  app.get(['/sitemap.xml', '/sitemap.xml/', '/sitemap_index.xml'], async (_req, res) => {
    res.setHeader('Content-Type', 'application/xml; charset=UTF-8');
    res.setHeader('Cache-Control', 'public, max-age=3600');
    const distSitemap = path.join(distDir, 'sitemap.xml');
    const pubSitemap = path.join(publicDir, 'sitemap.xml');
    if (fs.existsSync(distSitemap)) {
      return res.status(200).send(fs.readFileSync(distSitemap, 'utf-8'));
    }
    if (fs.existsSync(pubSitemap)) {
      return res.status(200).send(fs.readFileSync(pubSitemap, 'utf-8'));
    }
    const { generateSitemapXml } = await import('./src/data/toolsRegistry.ts');
    res.status(200).send(generateSitemapXml().trim() + '\n');
  });

  // Serve favicons, apple-touch-icon, and webmanifest files directly from public/ or dist/
  const staticAssetFiles: Record<string, string> = {
    '/icon.svg': 'image/svg+xml; charset=utf-8',
    '/favicon.svg': 'image/svg+xml; charset=utf-8',
    '/favicon.ico': 'image/x-icon',
    '/favicon-16x16.png': 'image/png',
    '/favicon-32x32.png': 'image/png',
    '/favicon-48x48.png': 'image/png',
    '/apple-touch-icon.png': 'image/png',
    '/icon-192.png': 'image/png',
    '/icon-512.png': 'image/png',
    '/site.webmanifest': 'application/manifest+json; charset=utf-8',
    '/manifest.webmanifest': 'application/manifest+json; charset=utf-8',
  };

  for (const [routePath, contentType] of Object.entries(staticAssetFiles)) {
    app.get(routePath, (_req, res, next) => {
      const fileName = routePath.replace(/^\/+/, '');
      const distFile = path.join(distDir, fileName);
      const pubFile = path.join(publicDir, fileName);
      const targetFile = fs.existsSync(distFile)
        ? distFile
        : fs.existsSync(pubFile)
        ? pubFile
        : null;
      if (!targetFile) return next();
      res.setHeader('Content-Type', contentType);
      res.setHeader('Cache-Control', 'public, max-age=86400');
      res.status(200).send(fs.readFileSync(targetFile));
    });
  }

  // Canonical trailing-slash normalization (redirect /slug/ -> /slug)
  app.use((req, res, next) => {
    if (req.path.length > 1 && req.path.endsWith('/')) {
      const cleanPath = req.path.replace(/\/+$/, '');
      const query = req.url.slice(req.path.length);
      return res.redirect(301, cleanPath + query);
    }
    next();
  });

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const { renderRouteToHtml } = await import('./src/ssrRender.tsx');

    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'custom',
    });

    app.use(vite.middlewares);

    app.use('*', async (req, res, next) => {
      try {
        const url = req.originalUrl;
        const rawTemplate = fs.readFileSync(
          path.resolve(rootDir, 'index.html'),
          'utf-8'
        );
        const template = await vite.transformIndexHtml(url, rawTemplate);
        const { html, status } = renderRouteToHtml(template, req.path);
        res.status(status).set({ 'Content-Type': 'text/html; charset=utf-8' }).end(html);
      } catch (e) {
        vite.ssrFixStacktrace(e as Error);
        next(e);
      }
    });
  } else {
    app.use(
      express.static(distDir, {
        index: false,
        redirect: false,
      })
    );

    app.get('*', (req, res) => {
      const slug = req.path === '/' ? '' : req.path.replace(/^\/+/, '');
      const flatHtmlFile =
        req.path === '/'
          ? path.join(distDir, 'index.html')
          : path.join(distDir, `${slug}.html`);
      const dirHtmlFile = path.join(distDir, slug, 'index.html');
      const targetHtml = fs.existsSync(flatHtmlFile)
        ? flatHtmlFile
        : fs.existsSync(dirHtmlFile)
        ? dirHtmlFile
        : null;

      if (targetHtml) {
        return res
          .status(200)
          .set({ 'Content-Type': 'text/html; charset=utf-8' })
          .send(fs.readFileSync(targetHtml, 'utf-8'));
      }

      const notFoundFile = path.join(distDir, '404.html');
      if (fs.existsSync(notFoundFile)) {
        return res
          .status(404)
          .set({ 'Content-Type': 'text/html; charset=utf-8' })
          .send(fs.readFileSync(notFoundFile, 'utf-8'));
      }

      res.status(404).send('404 Not Found');
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`UtilBox server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
