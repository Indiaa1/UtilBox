import React, { useState, useMemo } from 'react';
import { Search, ArrowRight, ShieldCheck, Zap, Cpu } from 'lucide-react';
import { CATEGORIES, toolsRegistry } from '../data/toolsRegistry';
import { CategorySlug } from '../types/tool';
import { SmartLink } from '../components/Layout';

interface HomePageProps {
  onNavigate: (path: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<'all' | CategorySlug>('all');

  const filteredTools = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return toolsRegistry.filter((tool) => {
      const matchesCat =
        activeCategory === 'all' || tool.category === activeCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        tool.name.toLowerCase().includes(q) ||
        tool.shortTitle.toLowerCase().includes(q) ||
        tool.description.toLowerCase().includes(q) ||
        tool.keywords.some((k) => k.toLowerCase().includes(q))
      );
    });
  }, [searchQuery, activeCategory]);

  const popularTools = useMemo(
    () => toolsRegistry.filter((t) => t.popular),
    []
  );

  return (
    <div>
      {/* Hero + Instant Search & Category Filter */}
      <section className="bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 text-xs font-medium text-blue-600 dark:text-blue-400 mb-3">
              <span>30 Client-Side Browser Utilities</span>
              <span aria-hidden="true">·</span>
              <span>Zero Sign-Up</span>
              <span aria-hidden="true">·</span>
              <span>Zero External APIs</span>
            </div>
            <h1
              className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 dark:text-white leading-tight"
              style={{ textWrap: 'balance' }}
            >
              Instant Browser Tools for Text, Creators &amp; Everyday Decisions
            </h1>
            <p className="mt-4 text-base text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl">
              Every calculator, formatter, and cleaner on UtilBox runs 100% locally
              inside your browser tab. Your text, scripts, and financial figures
              never leave your device.
            </p>
          </div>

          {/* Search & Interactive Category Segmented Filter */}
          <div className="mt-8 max-w-3xl space-y-4">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search all 30 browser tools by name, keyword, or task"
                placeholder="Search 30 tools (e.g., word counter, GST, YouTube chapters, duplicate lines, CGPA)..."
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
                  { id: 'all', label: 'All Tools (30)' },
                  { id: 'text-tools', label: 'Text Tools (10)' },
                  { id: 'creator-tools', label: 'Creator Tools (10)' },
                  { id: 'calculators', label: 'Calculators (10)' },
                ].map((tab) => {
                  const active = activeCategory === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() =>
                        setActiveCategory(tab.id as 'all' | CategorySlug)
                      }
                      className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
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

              <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                Showing <strong className="text-slate-900 dark:text-white">{filteredTools.length}</strong> of 30 utilities
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-14">
        {/* If searching or filtering a specific category, show unified filtered grid */}
        {searchQuery.trim() !== '' || activeCategory !== 'all' ? (
          <section>
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                {searchQuery.trim()
                  ? `Search Results for "${searchQuery}"`
                  : CATEGORIES.find((c) => c.slug === activeCategory)?.name}
              </h2>
              {(searchQuery.trim() !== '' || activeCategory !== 'all') && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setActiveCategory('all');
                  }}
                  className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
                >
                  Reset Filters
                </button>
              )}
            </div>

            {filteredTools.length === 0 ? (
              <div className="p-8 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-center">
                <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
                  No tools matched &ldquo;{searchQuery}&rdquo;.
                </p>
                <p className="text-xs text-slate-500 mt-1">
                  Try searching for keywords like &ldquo;word&rdquo;, &ldquo;slug&rdquo;, &ldquo;YouTube&rdquo;, &ldquo;GST&rdquo;, or &ldquo;loan&rdquo;.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredTools.map((tool) => {
                  const catName =
                    CATEGORIES.find((c) => c.slug === tool.category)?.shortName ||
                    tool.category;
                  return (
                    <SmartLink
                      key={tool.slug}
                      href={`/${tool.slug}`}
                      onNavigate={onNavigate}
                      className="group p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-blue-500 dark:hover:border-blue-500 transition-colors flex flex-col justify-between"
                    >
                      <div>
                        <div className="text-xs text-slate-500 dark:text-slate-400 mb-1">
                          {catName}
                        </div>
                        <h3 className="text-base font-semibold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                          {tool.name}
                        </h3>
                        <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                          {tool.description}
                        </p>
                      </div>
                      <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-xs font-medium text-blue-600 dark:text-blue-400">
                        <span>Open Utility</span>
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
            {/* Popular / Quick-Access Tools Grid */}
            <section aria-labelledby="popular-tools-heading">
              <div className="flex items-baseline justify-between mb-5">
                <div>
                  <h2
                    id="popular-tools-heading"
                    className="text-xl font-bold text-slate-900 dark:text-white"
                  >
                    Popular &amp; Quick-Access Tools
                  </h2>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                    Most frequently used browser utilities for daily writing, social publishing, and pricing calculations.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {popularTools.map((tool) => {
                  const catName =
                    CATEGORIES.find((c) => c.slug === tool.category)?.shortName ||
                    'Utility';
                  return (
                    <SmartLink
                      key={tool.slug}
                      href={`/${tool.slug}`}
                      onNavigate={onNavigate}
                      className="group p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-blue-600 dark:hover:border-blue-500 transition-colors flex flex-col justify-between"
                    >
                      <div>
                        <div className="text-[11px] text-blue-600 dark:text-blue-400 font-medium mb-1">
                          {catName} · Popular
                        </div>
                        <h3 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                          {tool.shortTitle}
                        </h3>
                        <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
                          {tool.description}
                        </p>
                      </div>
                      <div className="mt-3 text-xs font-semibold text-slate-700 dark:text-slate-300 group-hover:text-blue-600 dark:group-hover:text-blue-400 inline-flex items-center gap-1">
                        <span>Launch</span>
                        <ArrowRight className="w-3 h-3" />
                      </div>
                    </SmartLink>
                  );
                })}
              </div>
            </section>

            {/* All 3 Category Sections */}
            {CATEGORIES.map((category, index) => {
              const catTools = toolsRegistry.filter(
                (t) => t.category === category.slug
              );
              return (
                <section
                  key={category.slug}
                  aria-labelledby={`cat-heading-${category.slug}`}
                  className="pt-4 border-t border-slate-200 dark:border-slate-800"
                >
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
                    <div>
                      <div className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
                        0{index + 1}. Category Suite · 10 Utilities
                      </div>
                      <h2
                        id={`cat-heading-${category.slug}`}
                        className="text-2xl font-bold text-slate-900 dark:text-white"
                      >
                        {category.name}
                      </h2>
                      <p className="mt-1 text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-2xl">
                        {category.description}
                      </p>
                    </div>
                    <SmartLink
                      href={`/${category.slug}`}
                      onNavigate={onNavigate}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline whitespace-nowrap shrink-0"
                    >
                      <span>View {category.shortName} Hub</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </SmartLink>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {catTools.map((tool) => (
                      <SmartLink
                        key={tool.slug}
                        href={`/${tool.slug}`}
                        onNavigate={onNavigate}
                        className="group p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-blue-500 dark:hover:border-blue-500 transition-colors flex flex-col justify-between"
                      >
                        <div>
                          <h3 className="text-base font-semibold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                            {tool.name}
                          </h3>
                          <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                            {tool.description}
                          </p>
                        </div>
                        <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 group-hover:text-blue-600 dark:group-hover:text-blue-400">
                          <span className="font-mono">/{tool.slug}</span>
                          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                        </div>
                      </SmartLink>
                    ))}
                  </div>
                </section>
              );
            })}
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
              How UtilBox processes text, creator scripts, and financial calculations directly on your hardware.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
                <ShieldCheck className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
                <span>100% In-Browser Privacy</span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Your pasted documents, email lists, SRT transcripts, and salary numbers are processed inside your browser’s local JavaScript engine and never transmitted to external backend databases.
              </p>
            </div>

            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
                <Zap className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
                <span>Zero API Latency</span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Because no tool depends on third-party REST APIs or remote rate limits, every keystroke updates counters, diffs, and amortization schedules in under 5 milliseconds.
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
