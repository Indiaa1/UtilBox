import React from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';
import {
  getRouteMetadata,
  GOOGLE_SITE_VERIFICATION,
  normalizePathname,
} from './data/toolsRegistry';

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export function renderRouteToHtml(
  templateHtml: string,
  rawPathname: string
): { html: string; status: number } {
  const pathname = normalizePathname(rawPathname);
  const meta = getRouteMetadata(pathname);
  const appHtml = renderToString(<App initialPath={pathname} />);

  const safeTitle = escapeHtml(meta.title);
  const safeDesc = escapeHtml(meta.description);
  const safeCanonical = escapeHtml(meta.canonicalUrl);
  const jsonLdString = JSON.stringify(meta.jsonLd);

  let html = templateHtml;

  // Replace title
  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${safeTitle}</title>`);

  // Replace meta description
  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="description" content="${safeDesc}" />`
  );

  // Ensure google-site-verification tag is always present
  if (!html.includes('name="google-site-verification"')) {
    html = html.replace(
      '<head>',
      `<head>\n    <meta name="google-site-verification" content="${GOOGLE_SITE_VERIFICATION}" />`
    );
  }

  // Replace canonical link
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"[^>]*\/?>/i,
    `<link rel="canonical" href="${safeCanonical}" id="canonical-link" />`
  );

  // Replace Open Graph & Twitter tags
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:title" content="${safeTitle}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:description" content="${safeDesc}" />`
  );
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:url" content="${safeCanonical}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:title" content="${safeTitle}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:description" content="${safeDesc}" />`
  );

  // Inject JSON-LD script right before </head>
  const jsonLdTag = `    <script id="route-jsonld" type="application/ld+json">${jsonLdString}</script>\n  </head>`;
  html = html.replace(/<\/head>/i, jsonLdTag);

  // Inject rendered React HTML into #root
  html = html.replace(
    '<div id="root"></div>',
    `<div id="root">${appHtml}</div>`
  );

  return {
    html,
    status: meta.is404 ? 404 : 200,
  };
}
