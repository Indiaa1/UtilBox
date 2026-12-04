import React from 'react';
import { ChevronRight, ArrowRight } from 'lucide-react';
import { CATEGORIES, getRelatedTools } from '../data/toolsRegistry';
import { ToolDefinition } from '../types/tool';
import { SmartLink } from '../components/Layout';

interface ToolPageProps {
  tool: ToolDefinition;
  onNavigate: (path: string) => void;
}

export const ToolPage: React.FC<ToolPageProps> = ({ tool, onNavigate }) => {
  const category = CATEGORIES.find((c) => c.slug === tool.category);
  const relatedTools = getRelatedTools(tool);
  const ToolComponent = tool.component;
  const ToolIcon = tool.icon;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-10">
      {/* 1. Breadcrumb Bar */}
      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 mb-4"
      >
        <SmartLink
          href="/"
          onNavigate={onNavigate}
          className="hover:text-slate-900 dark:hover:text-white transition-colors"
        >
          Home
        </SmartLink>
        <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
        {category && (
          <>
            <SmartLink
              href={`/${category.slug}`}
              onNavigate={onNavigate}
              className="hover:text-slate-900 dark:hover:text-white transition-colors"
            >
              {category.shortName}
            </SmartLink>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
          </>
        )}
        <span className="font-medium text-slate-900 dark:text-white">
          {tool.name}
        </span>
      </nav>

      {/* 2. Tool Header with Distinct Icon & Target Keyword H1 */}
      <div className="mb-6 flex items-start gap-4">
        <div className="w-12 h-12 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0 shadow-xs">
          <ToolIcon className="w-6 h-6" />
        </div>
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            {tool.h1}
          </h1>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400 max-w-3xl">
            {tool.description}
          </p>
        </div>
      </div>

      {/* 3. Interactive Tool Workspace (Above the Fold) */}
      <section
        aria-label={`${tool.h1} Workspace`}
        className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 mb-10"
      >
        <ToolComponent />
      </section>

      {/* 4. Related Tools Section (3–4 relevant tool cards linking directly to /<related-slug>) */}
      <section aria-labelledby="related-tools-heading" className="mb-12">
        <div className="flex items-center justify-between mb-4">
          <h2
            id="related-tools-heading"
            className="text-lg font-bold text-slate-900 dark:text-white"
          >
            Related Browser Utilities
          </h2>
          {category && (
            <SmartLink
              href={`/${category.slug}`}
              onNavigate={onNavigate}
              className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline inline-flex items-center gap-1"
            >
              <span>All {category.shortName}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </SmartLink>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {relatedTools.map((rel) => {
            const relCat =
              CATEGORIES.find((c) => c.slug === rel.category)?.shortName ||
              'Utility';
            const RelIcon = rel.icon;
            return (
              <SmartLink
                key={rel.slug}
                href={`/${rel.slug}`}
                onNavigate={onNavigate}
                className="group p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-blue-500 transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <div className="w-8 h-8 rounded-lg bg-blue-50 dark:bg-blue-950/60 border border-blue-100 dark:border-blue-900/60 flex items-center justify-center text-blue-600 dark:text-blue-400 shrink-0 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                      <RelIcon className="w-4 h-4" />
                    </div>
                    <span className="text-[11px] text-slate-500 dark:text-slate-400">
                      {relCat}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {rel.name}
                  </h3>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
                    {rel.description}
                  </p>
                </div>
                <div className="mt-3 text-xs font-semibold text-blue-600 dark:text-blue-400 inline-flex items-center gap-1">
                  <span>Open Utility</span>
                  <ArrowRight className="w-3 h-3" />
                </div>
              </SmartLink>
            );
          })}
        </div>
      </section>

      {/* 5. Helpful Guide & FAQ Section (Below the Tool) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* How to Use & Practical Examples */}
        <section
          aria-labelledby="how-to-use-heading"
          className="lg:col-span-5 p-6 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-6"
        >
          <div>
            <h2
              id="how-to-use-heading"
              className="text-base font-bold text-slate-900 dark:text-white mb-3"
            >
              How to Use {tool.name}
            </h2>
            <ol className="space-y-2.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              {tool.howToUse.map((step, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <span className="font-mono font-bold text-blue-600 dark:text-blue-400 tabular-nums shrink-0">
                    0{i + 1}.
                  </span>
                  <span className="leading-relaxed">{step}</span>
                </li>
              ))}
            </ol>
          </div>

          {tool.examples.length > 0 && (
            <div className="pt-5 border-t border-slate-200 dark:border-slate-800">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-3">
                Practical Usage Example
              </h3>
              {tool.examples.map((ex, i) => (
                <div
                  key={i}
                  className="p-3.5 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2 text-xs"
                >
                  <div className="font-semibold text-slate-800 dark:text-slate-200">
                    {ex.title}
                  </div>
                  <div>
                    <span className="text-slate-500">Input:</span>
                    <pre className="mt-1 p-2 rounded bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 font-mono text-[11px] whitespace-pre-wrap text-slate-800 dark:text-slate-200">
                      {ex.input}
                    </pre>
                  </div>
                  <div>
                    <span className="text-slate-500">Output:</span>
                    <pre className="mt-1 p-2 rounded bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 font-mono text-[11px] whitespace-pre-wrap text-blue-700 dark:text-blue-300">
                      {ex.output}
                    </pre>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Frequently Asked Questions */}
        <section
          aria-labelledby="faq-heading"
          className="lg:col-span-7 p-6 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
        >
          <h2
            id="faq-heading"
            className="text-base font-bold text-slate-900 dark:text-white mb-4"
          >
            Frequently Asked Questions
          </h2>
          <div className="divide-y divide-slate-200 dark:divide-slate-800">
            {tool.faqs.map((faq, idx) => (
              <div key={idx} className="py-4 first:pt-0 last:pb-0">
                <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                  {faq.question}
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
