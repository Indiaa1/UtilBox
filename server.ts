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

  // Serve /robots.txt
  app.get('/robots.txt', async (_req, res) => {
    const distRobots = path.join(distDir, 'robots.txt');
    const pubRobots = path.join(publicDir, 'robots.txt');
    if (fs.existsSync(distRobots)) {
      return res.type('text/plain').send(fs.readFileSync(distRobots, 'utf-8'));
    }
    if (fs.existsSync(pubRobots)) {
      return res.type('text/plain').send(fs.readFileSync(pubRobots, 'utf-8'));
    }
    const { generateRobotsTxt } = await import('./src/data/toolsRegistry.ts');
    res.type('text/plain').send(generateRobotsTxt());
  });

  // Serve /sitemap.xml
  app.get('/sitemap.xml', async (_req, res) => {
    const distSitemap = path.join(distDir, 'sitemap.xml');
    const pubSitemap = path.join(publicDir, 'sitemap.xml');
    if (fs.existsSync(distSitemap)) {
      return res.type('application/xml').send(fs.readFileSync(distSitemap, 'utf-8'));
    }
    if (fs.existsSync(pubSitemap)) {
      return res.type('application/xml').send(fs.readFileSync(pubSitemap, 'utf-8'));
    }
    const { generateSitemapXml } = await import('./src/data/toolsRegistry.ts');
    res.type('application/xml').send(generateSitemapXml());
  });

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
        res.status(status).set({ 'Content-Type': 'text/html' }).end(html);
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
      const prerenderedFile =
        req.path === '/'
          ? path.join(distDir, 'index.html')
          : path.join(distDir, slug, 'index.html');

      if (fs.existsSync(prerenderedFile)) {
        return res
          .status(200)
          .set({ 'Content-Type': 'text/html' })
          .send(fs.readFileSync(prerenderedFile, 'utf-8'));
      }

      const notFoundFile = path.join(distDir, '404.html');
      if (fs.existsSync(notFoundFile)) {
        return res
          .status(404)
          .set({ 'Content-Type': 'text/html' })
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
