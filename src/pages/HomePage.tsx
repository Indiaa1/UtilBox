import React, { useState, useMemo } from 'react';
import { Search, ArrowRight, ShieldCheck, Zap, Cpu, FolderKanban } from 'lucide-react';
import {
  CATEGORIES,
  toolsRegistry,
  getFeaturedHomeTools,
  getToolsByCategory,
} from '../data/toolsRegistry';
import { CategorySlug } from '../types/tool';
import { SmartLink } from '../components/Layout';

interface HomePageProps {
  onNavigate: (path: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<'featured' | 'all' | CategorySlug>('featured');

  // 14 curated high-demand tools shown by default on Homepage (preventing a 50-card dump)
  const featuredTools = useMemo(() => getFeaturedHomeTools(), []);

  // Search/filter searches across ALL 50 tools in toolsRegistry
  const filteredTools = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return toolsRegistry.filter((tool) => {
      const matchesCat =
        activeCategory === 'all' ||
        activeCategory === 'featured' ||
        tool.category === activeCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        tool.name.toLowerCase().includes(q) ||
        tool.h1.toLowerCase().includes(q) ||
        tool.shortTitle.toLowerCase().includes(q) ||
        tool.description.toLowerCase().includes(q) ||
        tool.keywords.some((k) => k.toLowerCase().includes(q))
      );
    });
  }, [searchQuery, activeCategory]);

  const isFilteredView =
    searchQuery.trim() !== '' || activeCategory !== 'featured';

  return (
    <div>
      {/* Hero + Instant Search Across All Tools */}
      <section className="bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-blue-600 dark:text-blue-400 mb-3">
              <span>{toolsRegistry.length} Free Online Browser Tools</span>
              <span aria-hidden="true">·</span>
              <span>100% Client-Side Execution</span>
              <span aria-hidden="true">·</span>
              <span>Zero Sign-Up or Uploads</span>
            </div>
            <h1
              className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 dark:text-white leading-tight"
              style={{ textWrap: 'balance' }}
            >
              Fast, Private Browser Tools for PDF, Images, Calculators &amp; Text
            </h1>
            <p className="mt-3.5 text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl">
              Merge and split PDFs, convert PNG/JPG/WebP/SVG, calculate Loan EMI, SIP &amp;
              Indian GST, clean text lists, and format JSON—all running 100% locally
              inside your browser tab with zero server uploads.
            </p>
          </div>

          {/* Instant Search Across All Tools & Category Filter Bar */}
          <div className="mt-7 max-w-3xl space-y-3.5">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label={`Search all ${toolsRegistry.length} browser tools by name, keyword, or task`}
                placeholder={`Search all ${toolsRegistry.length} tools (e.g., Merge PDF, Split PDF, SVG to PNG, EMI, SIP, GST, BMI, JSON, UUID)...`}
                className="w-full pl-11 pr-4 py-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white dark:focus:bg-slate-950 transition-colors"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div
                role="tablist"
                aria-label="Filter tools by category"
                className="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
              >
                {[
                  { id: 'featured', label: `Top Featured (${featuredTools.length})` },
                  ...CATEGORIES.map((c) => ({
                    id: c.slug,
                    label: `${c.shortName} (${getToolsByCategory(c.slug).length})`,
                  })),
                  { id: 'all', label: `All ${toolsRegistry.length}` },
                ].map((tab) => {
                  const active = activeCategory === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() =>
                        setActiveCategory(tab.id as 'featured' | 'all' | CategorySlug)
                      }
                      className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs font-semibold'
                          : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-14">
        {/* If user is searching or selected a category tab, show matching tools across the full catalog */}
        {isFilteredView ? (
          <section>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
              <div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                  {searchQuery.trim()
                    ? `Search Results for "${searchQuery}" (${filteredTools.length})`
                    : activeCategory === 'all'
                      ? `All ${toolsRegistry.length} Browser Utilities`
                      : CATEGORIES.find((c) => c.slug === activeCategory)?.name}
                </h2>
                <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
                  Showing {filteredTools.length} of {toolsRegistry.length} tools
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setActiveCategory('featured');
                }}
                className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
              >
                ← Back to Compact Featured View
              </button>
            </div>

            {filteredTools.length === 0 ? (
              <div className="p-8 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-center">
                <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
                  No tools matched &ldquo;{searchQuery}&rdquo;.
                </p>
                <p className="text-xs text-slate-500 mt-1">
                  Try keywords like &ldquo;PDF&rdquo;, &ldquo;image&rdquo;, &ldquo;EMI&rdquo;, &ldquo;SIP&rdquo;, &ldquo;GST&rdquo;, &ldquo;JSON&rdquo;, &ldquo;QR&rdquo;, or &ldquo;word&rdquo;.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredTools.map((tool) => {
                  const catName =
                    CATEGORIES.find((c) => c.slug === tool.category)?.shortName ||
                    tool.category;
                  const ToolIcon = tool.icon;
                  return (
                    <SmartLink
                      key={tool.slug}
                      href={`/${tool.slug}`}
                      onNavigate={onNavigate}
                      className="group p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-blue-500 dark:hover:border-blue-500 transition-colors flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-3 mb-3">
                          <div className="w-10 h-10 rounded-lg bg-blue-50 dark:bg-blue-950/60 border border-blue-100 dark:border-blue-900/60 flex items-center justify-center text-blue-600 dark:text-blue-400 shrink-0 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                            <ToolIcon className="w-5 h-5" />
                          </div>
                          <span className="text-xs text-slate-500 dark:text-slate-400">
                            {catName}
                          </span>
                        </div>
                        <h3 className="text-base font-semibold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                          {tool.name}
                        </h3>
                        <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                          {tool.description}
                        </p>
                      </div>
                      <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-xs font-medium text-blue-600 dark:text-blue-400">
                        <span>Open {tool.shortTitle}</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                      </div>
                    </SmartLink>
                  );
                })}
              </div>
            )}
          </section>
        ) : (
          <>
            {/* Compact Homepage Featured Grid: Strictly 14 High-Demand Tools */}
            <section aria-labelledby="featured-tools-heading">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-5">
                <div>
                  <h2
                    id="featured-tools-heading"
                    className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white"
                  >
                    Most Popular &amp; High-Demand Tools ({featuredTools.length})
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
                    Curated everyday essentials across PDF, Image, Financial Calculators, Text &amp; Developer utilities. Use search above or category hubs below for all {toolsRegistry.length} tools.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveCategory('all')}
                  className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline self-start sm:self-auto cursor-pointer whitespace-nowrap"
                >
                  View All {toolsRegistry.length} Tools →
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {featuredTools.map((tool) => {
                  const catName =
                    CATEGORIES.find((c) => c.slug === tool.category)?.shortName ||
                    'Utility';
                  const ToolIcon = tool.icon;
                  return (
                    <SmartLink
                      key={tool.slug}
                      href={`/${tool.slug}`}
                      onNavigate={onNavigate}
                      className="group p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-blue-600 dark:hover:border-blue-500 transition-colors flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-2.5">
                          <div className="w-9 h-9 rounded-lg bg-blue-50 dark:bg-blue-950/60 border border-blue-100 dark:border-blue-900/60 flex items-center justify-center text-blue-600 dark:text-blue-400 shrink-0 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                            <ToolIcon className="w-4 h-4" />
                          </div>
                          <span className="text-[11px] text-blue-600 dark:text-blue-400 font-medium">
                            {catName}
                          </span>
                        </div>
                        <h3 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                          {tool.name}
                        </h3>
                        <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
                          {tool.description}
                        </p>
                      </div>
                      <div className="mt-3 pt-2.5 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-300 group-hover:text-blue-600 dark:group-hover:text-blue-400">
                        <span>Launch Tool</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                      </div>
                    </SmartLink>
                  );
                })}
              </div>
            </section>

            {/* Clean Category Quick-Access Directory Cards */}
            <section
              aria-labelledby="category-directory-heading"
              className="pt-6 border-t border-slate-200 dark:border-slate-800"
            >
              <div className="mb-6">
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 dark:text-blue-400 mb-1">
                  <FolderKanban className="w-3.5 h-3.5" />
                  <span>Full {toolsRegistry.length}-Tool Catalog by Category</span>
                </div>
                <h2
                  id="category-directory-heading"
                  className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white"
                >
                  Browse Dedicated Category Hubs
                </h2>
                <p className="mt-1 text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-2xl">
                  Explore all {toolsRegistry.length} browser utilities organized into 5 specialized hubs, or click any quick-jump tool link below.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {CATEGORIES.map((category) => {
                  const catTools = getToolsByCategory(category.slug);
                  const previewTools = catTools.slice(0, 4);
                  return (
                    <div
                      key={category.slug}
                      className="p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <SmartLink
                            href={`/${category.slug}`}
                            onNavigate={onNavigate}
                            className="text-base font-bold text-slate-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                          >
                            {category.shortName}
                          </SmartLink>
                          <span className="text-xs font-mono tabular-nums text-blue-600 dark:text-blue-400 font-semibold">
                            {catTools.length} tools
                          </span>
                        </div>
                        <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
                          {category.description}
                        </p>

                        <div className="space-y-1.5 border-t border-slate-100 dark:border-slate-800 pt-3">
                          {previewTools.map((t) => (
                            <SmartLink
                              key={t.slug}
                              href={`/${t.slug}`}
                              onNavigate={onNavigate}
                              className="flex items-center justify-between text-xs text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 py-0.5 transition-colors"
                            >
                              <span className="truncate">{t.name}</span>
                              <ArrowRight className="w-3 h-3 shrink-0 opacity-60" />
                            </SmartLink>
                          ))}
                        </div>
                      </div>

                      <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800">
                        <SmartLink
                          href={`/${category.slug}`}
                          onNavigate={onNavigate}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline"
                        >
                          <span>View all {catTools.length} in {category.shortName}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </SmartLink>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          </>
        )}

        {/* Trust & How-It-Works Strip */}
        <section
          aria-labelledby="trust-architecture-heading"
          className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
        >
          <div className="max-w-2xl mb-6">
            <h2
              id="trust-architecture-heading"
              className="text-xl font-bold text-slate-900 dark:text-white"
            >
              Built for Speed, Privacy &amp; Zero-API Reliability
            </h2>
            <p className="mt-1.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              How UtilBox processes PDFs, images, text, and financial calculations directly on your hardware.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
                <ShieldCheck className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
                <span>100% In-Browser Privacy</span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Your PDF documents, personal photos, pasted text, email lists, and loan numbers are processed inside your browser’s local JavaScript engine and never uploaded to external servers.
              </p>
            </div>

            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
                <Zap className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
                <span>Zero API Latency</span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Because no tool depends on third-party REST APIs or remote upload queues, every keystroke and file operation finishes in milliseconds right on your device.
              </p>
            </div>

            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
                <Cpu className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
                <span>Developer-Grade Precision</span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Designed with tabular numerals, one-click sample data loaders, and clean top-level URLs so you can bookmark and share any micro-tool without clutter.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
