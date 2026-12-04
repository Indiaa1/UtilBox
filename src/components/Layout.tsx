import React, { useState, useMemo } from 'react';
import { Sun, Moon, Menu, X, Search, ArrowRight } from 'lucide-react';
import { CATEGORIES, toolsRegistry, getToolsByCategory, getFeaturedHomeTools } from '../data/toolsRegistry';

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
  const [headerSearchOpen, setHeaderSearchOpen] = useState(false);
  const [headerQuery, setHeaderQuery] = useState('');

  const navItems = [
    { label: 'Calculators', href: '/calculators' },
    { label: 'Text Tools', href: '/text-tools' },
    { label: 'PDF & Image', href: '/pdf-image-tools' },
    { label: 'Creator Tools', href: '/creator-tools' },
    { label: 'Developer', href: '/developer-tools' },
    { label: 'About', href: '/about' },
  ];

  const featuredTools = useMemo(() => getFeaturedHomeTools().slice(0, 8), []);

  const quickSearchResults = useMemo(() => {
    const q = headerQuery.trim().toLowerCase();
    if (!q) return toolsRegistry.slice(0, 8);
    return toolsRegistry
      .filter(
        (t) =>
          t.name.toLowerCase().includes(q) ||
          t.shortTitle.toLowerCase().includes(q) ||
          t.h1.toLowerCase().includes(q) ||
          t.keywords.some((k) => k.toLowerCase().includes(q))
      )
      .slice(0, 10);
  }, [headerQuery]);

  const handleNav = (href: string) => {
    setMobileMenuOpen(false);
    setHeaderSearchOpen(false);
    setHeaderQuery('');
    onNavigate(href);
  };

  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      {/* Responsive Category-Wise Top Navigation Bar */}
      <header className="sticky top-0 z-30 bg-white/95 dark:bg-slate-950/95 backdrop-blur-xs border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 h-16">
          {/* Zone 1: Brand Wordmark */}
          <SmartLink
            href="/"
            onNavigate={handleNav}
            className="text-lg font-bold tracking-tight text-slate-900 dark:text-white whitespace-nowrap shrink-0"
          >
            UtilBox
          </SmartLink>

          {/* Zone 2: Desktop Category Navigation Links */}
          <nav
            aria-label="Primary Category Navigation"
            className="hidden lg:flex items-center gap-5 xl:gap-6 text-sm font-medium text-slate-600 dark:text-slate-300"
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

          {/* Zone 3: Quick Tool Search Trigger + Theme Toggle + Mobile Menu Button */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                setHeaderSearchOpen((prev) => !prev);
                setMobileMenuOpen(false);
              }}
              aria-label={`Search all ${toolsRegistry.length} tools`}
              className="inline-flex items-center gap-2 px-3 py-2 text-xs font-medium text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
            >
              <Search className="w-3.5 h-3.5 text-slate-500" />
              <span className="hidden sm:inline">Search {toolsRegistry.length} Tools...</span>
            </button>

            <button
              type="button"
              onClick={onToggleDarkMode}
              aria-label={darkMode ? 'Switch to light theme' : 'Switch to dark theme'}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {darkMode ? (
                <>
                  <Sun className="w-3.5 h-3.5 text-amber-400" />
                  <span className="hidden sm:inline">Light</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5 text-slate-600" />
                  <span className="hidden sm:inline">Dark</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen((prev) => !prev);
                setHeaderSearchOpen(false);
              }}
              aria-label="Toggle navigation menu"
              className="lg:hidden p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-900 cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Instant Quick-Search Bar Drawer (Desktop & Mobile) */}
        {headerSearchOpen && (
          <div className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 px-4 sm:px-6 lg:px-8 py-4 shadow-lg">
            <div className="max-w-3xl mx-auto">
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  autoFocus
                  value={headerQuery}
                  onChange={(e) => setHeaderQuery(e.target.value)}
                  placeholder="Type tool name (e.g., Merge PDF, EMI, SIP, Compress Image, JSON, QR Code, GST)..."
                  className="w-full pl-10 pr-20 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
                <button
                  type="button"
                  onClick={() => {
                    setHeaderSearchOpen(false);
                    setHeaderQuery('');
                  }}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 px-2 py-1 text-xs text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 cursor-pointer"
                >
                  Close
                </button>
              </div>

              <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-1.5 max-h-72 overflow-y-auto">
                {quickSearchResults.map((tool) => {
                  const ToolIcon = tool.icon;
                  return (
                    <SmartLink
                      key={tool.slug}
                      href={`/${tool.slug}`}
                      onNavigate={handleNav}
                      className="flex items-center justify-between gap-2 p-2.5 rounded-lg hover:bg-blue-50 dark:hover:bg-slate-900 text-xs transition-colors"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <ToolIcon className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
                        <span className="font-semibold text-slate-900 dark:text-white truncate">
                          {tool.name}
                        </span>
                      </div>
                      <ArrowRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    </SmartLink>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Mobile Navigation Drawer with Search & Category Hubs */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 px-4 py-4 space-y-3">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={headerQuery}
                onChange={(e) => setHeaderQuery(e.target.value)}
                placeholder={`Search all ${toolsRegistry.length} tools...`}
                className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm"
              />
            </div>

            {headerQuery.trim() !== '' && (
              <div className="space-y-1 max-h-56 overflow-y-auto border-b border-slate-200 dark:border-slate-800 pb-3">
                {quickSearchResults.map((tool) => (
                  <SmartLink
                    key={tool.slug}
                    href={`/${tool.slug}`}
                    onNavigate={handleNav}
                    className="flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-slate-900"
                  >
                    <span>{tool.name}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </SmartLink>
                ))}
              </div>
            )}

            <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 px-3">
              Browse Categories
            </div>
            <div className="grid grid-cols-1 gap-1">
              <SmartLink
                href="/"
                onNavigate={handleNav}
                className={`block px-3 py-2.5 rounded-lg text-sm font-medium ${
                  currentPath === '/'
                    ? 'bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400'
                    : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-900'
                }`}
              >
                Home (Featured Tools)
              </SmartLink>
              {navItems.map((item) => (
                <SmartLink
                  key={item.href}
                  href={item.href}
                  onNavigate={handleNav}
                  className={`block px-3 py-2.5 rounded-lg text-sm font-medium ${
                    currentPath === item.href
                      ? 'bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400'
                      : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-900'
                  }`}
                >
                  {item.label}
                </SmartLink>
              ))}
            </div>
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
                {toolsRegistry.length} fast, privacy-first browser utilities across financial calculators,
                PDF &amp; image converters, SVG vector tools, text formatting, creator tools, and
                developer utilities. 100% local execution in your browser.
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
                {CATEGORIES.map((cat) => {
                  const count = getToolsByCategory(cat.slug).length;
                  return (
                    <li key={cat.slug}>
                      <SmartLink
                        href={`/${cat.slug}`}
                        onNavigate={handleNav}
                        className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                      >
                        {cat.shortName} ({count})
                      </SmartLink>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold text-slate-900 dark:text-white mb-3">
                Featured Utilities
              </h3>
              <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-400">
                {featuredTools.map((tool) => (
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
                Company &amp; Legal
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
                    Contact &amp; Feedback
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
