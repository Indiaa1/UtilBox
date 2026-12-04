import React, { useState, useMemo } from 'react';
import { Search, ArrowRight, ChevronRight } from 'lucide-react';
import { CATEGORIES, getToolsByCategory } from '../data/toolsRegistry';
import { CategoryDefinition } from '../types/tool';
import { SmartLink } from '../components/Layout';

interface CategoryHubPageProps {
  category: CategoryDefinition;
  onNavigate: (path: string) => void;
}

export const CategoryHubPage: React.FC<CategoryHubPageProps> = ({
  category,
  onNavigate,
}) => {
  const [search, setSearch] = useState('');

  const allInCategory = useMemo(
    () => getToolsByCategory(category.slug),
    [category.slug]
  );

  const tools = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return allInCategory;
    return allInCategory.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        t.h1.toLowerCase().includes(q) ||
        t.shortTitle.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q) ||
        t.keywords.some((k) => k.toLowerCase().includes(q))
    );
  }, [allInCategory, search]);

  const otherCategories = CATEGORIES.filter((c) => c.slug !== category.slug);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      {/* Breadcrumb Bar */}
      <nav
        aria-label="Breadcrumb"
        className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 mb-4"
      >
        <SmartLink
          href="/"
          onNavigate={onNavigate}
          className="hover:text-slate-900 dark:hover:text-white transition-colors"
        >
          Home
        </SmartLink>
        <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
        <span className="font-medium text-slate-900 dark:text-white">
          {category.shortName}
        </span>
      </nav>

      {/* Category Header + Instant Search */}
      <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 mb-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <div className="text-xs font-medium text-blue-600 dark:text-blue-400 mb-2">
              Category Hub · {allInCategory.length} Free Online Browser Utilities
            </div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
              {category.headline}
            </h1>
            <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              {category.description}
            </p>
          </div>

          <div className="w-full lg:w-80 shrink-0">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                aria-label={`Search within ${category.shortName}`}
                placeholder={`Filter ${allInCategory.length} ${category.shortName.toLowerCase()}...`}
                className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Category Tools Grid */}
      <section aria-label={`${category.name} List`} className="mb-12">
        {tools.length === 0 ? (
          <div className="p-8 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-center">
            <p className="text-sm text-slate-700 dark:text-slate-300">
              No utilities in {category.shortName} matched &ldquo;{search}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => setSearch('')}
              className="mt-2 text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
            >
              Show All {allInCategory.length} Tools
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {tools.map((tool, idx) => {
              const ToolIcon = tool.icon;
              return (
                <SmartLink
                  key={tool.slug}
                  href={`/${tool.slug}`}
                  onNavigate={onNavigate}
                  className="group p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-blue-500 dark:hover:border-blue-500 transition-colors flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs text-slate-400 dark:text-slate-500 mb-3 font-mono">
                      <span>{String(idx + 1).padStart(2, '0')}. /{tool.slug}</span>
                      {tool.popular && (
                        <span className="font-sans text-blue-600 dark:text-blue-400 font-medium">
                          Popular Utility
                        </span>
                      )}
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-lg bg-blue-50 dark:bg-blue-950/60 border border-blue-100 dark:border-blue-900/60 flex items-center justify-center text-blue-600 dark:text-blue-400 shrink-0 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                        <ToolIcon className="w-5 h-5" />
                      </div>
                      <div>
                        <h2 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                          {tool.h1}
                        </h2>
                        <p className="mt-1.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                          {tool.description}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-xs font-semibold text-blue-600 dark:text-blue-400">
                    <span>Open {tool.name}</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </SmartLink>
              );
            })}
          </div>
        )}
      </section>

      {/* Category SEO Guidance & Cross-Category Links */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <section className="lg:col-span-7 p-6 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-3">
            {category.seoGuidanceTitle}
          </h2>
          <div className="space-y-3 text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            {category.seoGuidanceParagraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </section>

        <section className="lg:col-span-5 p-6 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col justify-between">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white mb-3">
              Explore Other UtilBox Categories
            </h2>
            <div className="space-y-3">
              {otherCategories.map((other) => (
                <SmartLink
                  key={other.slug}
                  href={`/${other.slug}`}
                  onNavigate={onNavigate}
                  className="block p-4 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 hover:border-blue-500 transition-colors"
                >
                  <div className="flex items-center justify-between text-sm font-semibold text-slate-900 dark:text-white">
                    <span>{other.name}</span>
                    <ArrowRight className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
                  </div>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                    {other.description}
                  </p>
                </SmartLink>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
