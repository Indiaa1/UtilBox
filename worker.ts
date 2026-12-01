import {
  generateRobotsTxt,
  generateSitemapXml,
  getAllValidRoutes,
} from './src/data/toolsRegistry';

interface Env {
  ASSETS: {
    fetch: (request: Request | string) => Promise<Response>;
  };
}

const VALID_ROUTES = new Set(getAllValidRoutes());

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const pathname = url.pathname;

    // 1. Canonical Trailing-Slash Redirect (/slug/ -> /slug)
    if (pathname.length > 1 && pathname.endsWith('/')) {
      const cleanPath = pathname.replace(/\/+$/, '');
      return Response.redirect(`${url.origin}${cleanPath}${url.search}`, 301);
    }

    // 2. Serve /robots.txt
    if (pathname === '/robots.txt') {
      return new Response(generateRobotsTxt(), {
        status: 200,
        headers: {
          'content-type': 'text/plain; charset=utf-8',
          'cache-control': 'public, max-age=3600',
        },
      });
    }

    // 3. Serve /sitemap.xml
    if (pathname === '/sitemap.xml') {
      return new Response(generateSitemapXml(), {
        status: 200,
        headers: {
          'content-type': 'application/xml; charset=utf-8',
          'cache-control': 'public, max-age=3600',
        },
      });
    }

    // 4. Delegate static assets and prerendered routes to Cloudflare Workers Assets binding
    if (env.ASSETS) {
      const assetResponse = await env.ASSETS.fetch(request);
      if (assetResponse.status !== 404) {
        return assetResponse;
      }

      // If route is a known SPA route, serve its prerendered index.html
      if (VALID_ROUTES.has(pathname)) {
        const htmlUrl = new URL(
          pathname === '/' ? '/index.html' : `${pathname}/index.html`,
          url.origin
        );
        return env.ASSETS.fetch(new Request(htmlUrl.toString(), request));
      }

      // Unknown route: return prerendered 404.html with HTTP 404 status
      const notFoundUrl = new URL('/404.html', url.origin);
      const notFoundRes = await env.ASSETS.fetch(
        new Request(notFoundUrl.toString(), request)
      );
      return new Response(notFoundRes.body, {
        status: 404,
        headers: {
          'content-type': 'text/html; charset=utf-8',
        },
      });
    }

    return new Response('Not Found', { status: 404 });
  },
};
