import React, { useState } from 'react';
import { Sun, Moon, Menu, X } from 'lucide-react';
import { CATEGORIES, toolsRegistry } from '../data/toolsRegistry';

interface SmartLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  onNavigate: (path: string) => void;
  children: React.ReactNode;
}

export const SmartLink: React.FC<SmartLinkProps> = ({
  href,
  onNavigate,
  children,
  onClick,
  ...rest
}) => {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onClick) onClick(e);
    if (
      e.defaultPrevented ||
      e.button !== 0 ||
      e.metaKey ||
      e.altKey ||
      e.ctrlKey ||
      e.shiftKey
    ) {
      return;
    }
    if (href.startsWith('/')) {
      e.preventDefault();
      onNavigate(href);
    }
  };

  return (
    <a href={href} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
};

interface LayoutProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  darkMode: boolean;
  onToggleDarkMode: () => void;
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({
  currentPath,
  onNavigate,
  darkMode,
  onToggleDarkMode,
  children,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: 'Text Tools', href: '/text-tools' },
    { label: 'Creator Tools', href: '/creator-tools' },
    { label: 'Calculators', href: '/calculators' },
    { label: 'About', href: '/about' },
  ];

  const popularTools = toolsRegistry.filter((t) => t.popular).slice(0, 6);

  const handleNav = (href: string) => {
    setMobileMenuOpen(false);
    onNavigate(href);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-30 bg-white/95 dark:bg-slate-950/95 backdrop-blur-xs border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-8 px-4 sm:px-6 lg:px-8 h-16">
          {/* Zone 1: Single text element wordmark */}
          <SmartLink
            href="/"
            onNavigate={handleNav}
            className="text-lg font-bold tracking-tight text-slate-900 dark:text-white whitespace-nowrap shrink-0"
          >
            UtilBox
          </SmartLink>

          {/* Zone 2: 4 clean single-line text navigation links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600 dark:text-slate-300"
          >
            {navItems.map((item) => {
              const isActive = currentPath === item.href;
              return (
                <SmartLink
                  key={item.href}
                  href={item.href}
                  onNavigate={handleNav}
                  className={`transition-colors whitespace-nowrap shrink-0 hover:text-slate-900 dark:hover:text-white ${
                    isActive
                      ? 'text-blue-600 dark:text-blue-400 font-semibold underline underline-offset-8'
                      : ''
                  }`}
                >
                  {item.label}
                </SmartLink>
              );
            })}
          </nav>

          {/* Zone 3: Primary action (Theme toggle + mobile drawer trigger) */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onToggleDarkMode}
              aria-label={darkMode ? 'Switch to light theme' : 'Switch to dark theme'}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {darkMode ? (
                <>
                  <Sun className="w-3.5 h-3.5 text-amber-400" />
                  <span>Light Mode</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5 text-slate-600" />
                  <span>Dark Mode</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="md:hidden p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-900 cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile navigation drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 px-4 py-3 space-y-1">
            {navItems.map((item) => (
              <SmartLink
                key={item.href}
                href={item.href}
                onNavigate={handleNav}
                className={`block px-3 py-2 rounded-lg text-sm font-medium ${
                  currentPath === item.href
                    ? 'bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400'
                    : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-900'
                }`}
              >
                {item.label}
              </SmartLink>
            ))}
          </div>
        )}
      </header>

      {/* Main Content Viewport */}
      <main className="flex-1">{children}</main>

      {/* Clean Developer-Grade Footer */}
      <footer className="bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 pb-10 border-b border-slate-200 dark:border-slate-800">
            <div className="lg:col-span-2 pr-4">
              <SmartLink
                href="/"
                onNavigate={handleNav}
                className="text-lg font-bold tracking-tight text-slate-900 dark:text-white"
              >
                UtilBox
              </SmartLink>
              <p className="mt-2.5 text-xs text-slate-600 dark:text-slate-400 leading-relaxed max-w-sm">
                30 fast, privacy-first browser utilities and decision calculators.
                Every calculation and text transformation executes 100% locally in
                your browser with zero sign-up walls or external API delays.
              </p>
              <div className="mt-4 flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                <span>100% Client-Side Execution</span>
                <span aria-hidden="true">·</span>
                <span>Zero Server Uploads</span>
              </div>
            </div>

            <div>
              <h3 className="text-xs font-semibold text-slate-900 dark:text-white mb-3">
                Category Hubs
              </h3>
              <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-400">
                {CATEGORIES.map((cat) => (
                  <li key={cat.slug}>
                    <SmartLink
                      href={`/${cat.slug}`}
                      onNavigate={handleNav}
                      className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                    >
                      {cat.shortName} (10)
                    </SmartLink>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold text-slate-900 dark:text-white mb-3">
                Popular Utilities
              </h3>
              <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-400">
                {popularTools.map((tool) => (
                  <li key={tool.slug}>
                    <SmartLink
                      href={`/${tool.slug}`}
                      onNavigate={handleNav}
                      className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                    >
                      {tool.shortTitle}
                    </SmartLink>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold text-slate-900 dark:text-white mb-3">
                Company & Legal
              </h3>
              <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-400">
                <li>
                  <SmartLink
                    href="/about"
                    onNavigate={handleNav}
                    className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                  >
                    About UtilBox
                  </SmartLink>
                </li>
                <li>
                  <SmartLink
                    href="/privacy-policy"
                    onNavigate={handleNav}
                    className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                  >
                    Privacy Policy
                  </SmartLink>
                </li>
                <li>
                  <SmartLink
                    href="/terms-of-use"
                    onNavigate={handleNav}
                    className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                  >
                    Terms of Use
                  </SmartLink>
                </li>
                <li>
                  <SmartLink
                    href="/contact"
                    onNavigate={handleNav}
                    className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                  >
                    Contact & Feedback
                  </SmartLink>
                </li>
                <li>
                  <a
                    href="/sitemap.xml"
                    className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                  >
                    XML Sitemap
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
            <div>© {new Date().getFullYear()} UtilBox. All rights reserved.</div>
            <div>
              Canonical Domain:{' '}
              <a
                href="https://utilbox.fsite.workers.dev/"
                className="underline hover:text-slate-700 dark:hover:text-slate-200"
              >
                utilbox.fsite.workers.dev
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};
