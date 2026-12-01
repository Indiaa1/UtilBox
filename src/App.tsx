/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import {
  getCategoryBySlug,
  getRouteMetadata,
  getToolBySlug,
  GOOGLE_SITE_VERIFICATION,
  normalizePathname,
} from './data/toolsRegistry';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { CategoryHubPage } from './pages/CategoryHubPage';
import { ToolPage } from './pages/ToolPage';
import {
  AboutPage,
  ContactPage,
  NotFoundPage,
  PrivacyPolicyPage,
  TermsOfUsePage,
} from './pages/LegalPages';

interface AppProps {
  initialPath?: string;
}

function setOrUpdateMetaTag(
  attrName: 'name' | 'property',
  attrValue: string,
  content: string
) {
  let el = document.head.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export default function App({ initialPath }: AppProps) {
  const [currentPath, setCurrentPath] = useState<string>(() => {
    if (initialPath) return normalizePathname(initialPath);
    if (typeof window !== 'undefined') {
      return normalizePathname(window.location.pathname);
    }
    return '/';
  });

  const [darkMode, setDarkMode] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      try {
        return localStorage.getItem('utilbox_theme') === 'dark';
      } catch {
        return false;
      }
    }
    return false;
  });

  useEffect(() => {
    if (typeof document === 'undefined') return;
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('utilbox_theme', darkMode ? 'dark' : 'light');
    } catch {
      // ignore storage restrictions
    }
  }, [darkMode]);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    // Normalize trailing slash in browser URL bar for canonical consistency
    const raw = window.location.pathname;
    const normalized = normalizePathname(raw);
    if (raw !== normalized && raw !== '/') {
      window.history.replaceState(null, '', normalized + window.location.search);
    }

    const handlePopState = () => {
      setCurrentPath(normalizePathname(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Sync per-route SEO metadata, canonical URL, Google verification tag, and JSON-LD in <head>
  useEffect(() => {
    if (typeof document === 'undefined') return;
    const meta = getRouteMetadata(currentPath);

    document.title = meta.title;
    setOrUpdateMetaTag('name', 'google-site-verification', GOOGLE_SITE_VERIFICATION);
    setOrUpdateMetaTag('name', 'description', meta.description);
    setOrUpdateMetaTag('property', 'og:title', meta.title);
    setOrUpdateMetaTag('property', 'og:description', meta.description);
    setOrUpdateMetaTag('property', 'og:url', meta.canonicalUrl);
    setOrUpdateMetaTag('property', 'og:type', meta.ogType);
    setOrUpdateMetaTag('property', 'og:site_name', 'UtilBox');
    setOrUpdateMetaTag('name', 'twitter:card', 'summary_large_image');
    setOrUpdateMetaTag('name', 'twitter:title', meta.title);
    setOrUpdateMetaTag('name', 'twitter:description', meta.description);

    let canonicalEl = document.head.querySelector(
      'link[rel="canonical"]'
    ) as HTMLLinkElement | null;
    if (!canonicalEl) {
      canonicalEl = document.createElement('link');
      canonicalEl.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalEl);
    }
    canonicalEl.setAttribute('href', meta.canonicalUrl);

    let scriptEl = document.head.querySelector(
      'script#route-jsonld'
    ) as HTMLScriptElement | null;
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.id = 'route-jsonld';
      scriptEl.type = 'application/ld+json';
      document.head.appendChild(scriptEl);
    }
    scriptEl.textContent = JSON.stringify(meta.jsonLd);
  }, [currentPath]);

  const handleNavigate = (nextPath: string) => {
    const normalized = normalizePathname(nextPath);
    if (typeof window !== 'undefined') {
      if (normalizePathname(window.location.pathname) !== normalized) {
        window.history.pushState(null, '', normalized);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    setCurrentPath(normalized);
  };

  const renderRouteContent = () => {
    if (currentPath === '/') {
      return <HomePage onNavigate={handleNavigate} />;
    }

    const category = getCategoryBySlug(currentPath);
    if (category) {
      return <CategoryHubPage category={category} onNavigate={handleNavigate} />;
    }

    const tool = getToolBySlug(currentPath);
    if (tool) {
      return <ToolPage key={tool.slug} tool={tool} onNavigate={handleNavigate} />;
    }

    if (currentPath === '/about') {
      return <AboutPage onNavigate={handleNavigate} />;
    }
    if (currentPath === '/privacy-policy') {
      return <PrivacyPolicyPage onNavigate={handleNavigate} />;
    }
    if (currentPath === '/terms-of-use') {
      return <TermsOfUsePage onNavigate={handleNavigate} />;
    }
    if (currentPath === '/contact') {
      return <ContactPage onNavigate={handleNavigate} />;
    }

    return <NotFoundPage onNavigate={handleNavigate} />;
  };

  return (
    <Layout
      currentPath={currentPath}
      onNavigate={handleNavigate}
      darkMode={darkMode}
      onToggleDarkMode={() => setDarkMode((prev) => !prev)}
    >
      {renderRouteContent()}
    </Layout>
  );
}
