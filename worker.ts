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

const ICON_SVG_INLINE = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64">
  <defs>
    <linearGradient id="ub-grad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#2563eb" />
      <stop offset="100%" stop-color="#1d4ed8" />
    </linearGradient>
  </defs>
  <rect width="64" height="64" rx="14" fill="url(#ub-grad)" />
  <path d="M17 15h9v22c0 4.4 2.7 7 6 7s6-2.6 6-7V15h9v22c0 9.6-6.3 15.5-15 15.5S17 46.6 17 37V15z" fill="#ffffff" />
  <rect x="38" y="15" width="9" height="7" rx="1.5" fill="#93c5fd" />
</svg>`;

const WEB_MANIFEST_INLINE = JSON.stringify(
  {
    name: 'UtilBox',
    short_name: 'UtilBox',
    description:
      '147+ Free Online Browser Tools for PDF, Images, SVG, Financial Calculators, Text Formatting, Social Media Creators, and Developers. 100% client-side in your browser.',
    start_url: '/',
    scope: '/',
    display: 'standalone',
    background_color: '#f8fafc',
    theme_color: '#2563eb',
    icons: [
      { src: '/icon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any' },
      { src: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { src: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { src: '/favicon-48x48.png', sizes: '48x48', type: 'image/png' },
      { src: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any maskable' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any maskable' },
    ],
  },
  null,
  2
);

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const pathname = url.pathname;
    const cleanLowerPath = (pathname.replace(/\/+$/, '') || '/').toLowerCase();
    const isHead = request.method === 'HEAD';

    // 1. Always serve /robots.txt directly with exact text/plain; charset=utf-8 header (never HTML or 404)
    if (cleanLowerPath === '/robots.txt') {
      const body = generateRobotsTxt();
      return new Response(isHead ? null : body, {
        status: 200,
        headers: {
          'Content-Type': 'text/plain; charset=utf-8',
          'Cache-Control': 'public, max-age=3600',
          'Access-Control-Allow-Origin': '*',
        },
      });
    }

    // 2. Always serve /sitemap.xml directly with exact application/xml; charset=utf-8 header (never HTML or 404)
    if (cleanLowerPath === '/sitemap.xml' || cleanLowerPath === '/sitemap_index.xml') {
      const body = generateSitemapXml().trim() + '\n';
      return new Response(isHead ? null : body, {
        status: 200,
        headers: {
          'Content-Type': 'application/xml; charset=utf-8',
          'Cache-Control': 'public, max-age=3600',
          'Access-Control-Allow-Origin': '*',
        },
      });
    }

    // 3. Direct SVG Favicon and Web Manifest handling (never hijacked by SPA fallback HTML)
    if (cleanLowerPath === '/icon.svg' || cleanLowerPath === '/favicon.svg') {
      return new Response(isHead ? null : ICON_SVG_INLINE, {
        status: 200,
        headers: {
          'Content-Type': 'image/svg+xml; charset=utf-8',
          'Cache-Control': 'public, max-age=86400',
        },
      });
    }

    if (cleanLowerPath === '/site.webmanifest' || cleanLowerPath === '/manifest.webmanifest') {
      return new Response(isHead ? null : WEB_MANIFEST_INLINE, {
        status: 200,
        headers: {
          'Content-Type': 'application/manifest+json; charset=utf-8',
          'Cache-Control': 'public, max-age=86400',
        },
      });
    }

    // 4. Canonical Trailing-Slash Redirect (/slug/ -> /slug)
    if (pathname.length > 1 && pathname.endsWith('/')) {
      const cleanPath = pathname.replace(/\/+$/, '');
      return Response.redirect(`${url.origin}${cleanPath}${url.search}`, 301);
    }

    // 5. Delegate static assets (including PNG favicons, JS, CSS, and prerendered HTML) to Cloudflare Assets
    if (env.ASSETS) {
      const assetResponse = await env.ASSETS.fetch(request);
      if (assetResponse.status !== 404) {
        return assetResponse;
      }

      // Never return HTML fallback for non-HTML file extensions (.xml, .txt, .json, .ico, .png, .svg, .js, .css)
      if (/\.(xml|txt|json|webmanifest|ico|png|svg|jpg|jpeg|webp|js|css|map)$/i.test(pathname)) {
        return new Response('Not Found', {
          status: 404,
          headers: { 'Content-Type': 'text/plain; charset=utf-8' },
        });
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
          'Content-Type': 'text/html; charset=utf-8',
        },
      });
    }

    return new Response('Not Found', { status: 404 });
  },
};

