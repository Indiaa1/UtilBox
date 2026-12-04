import React, { useState } from 'react';
import { ChevronRight, CheckCircle2, ArrowRight } from 'lucide-react';
import { CATEGORIES, toolsRegistry, getToolsByCategory } from '../data/toolsRegistry';
import { SmartLink } from '../components/Layout';

interface PageProps {
  onNavigate: (path: string) => void;
}

export const AboutPage: React.FC<PageProps> = ({ onNavigate }) => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-slate-500 mb-4">
        <SmartLink href="/" onNavigate={onNavigate} className="hover:text-slate-900 dark:hover:text-white">
          Home
        </SmartLink>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="font-medium text-slate-900 dark:text-white">About UtilBox</span>
      </nav>

      <article className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            About UtilBox &amp; Browser-Side Privacy Architecture
          </h1>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            UtilBox is a developer-grade suite of {toolsRegistry.length} client-side micro-tools built for writers, software engineers, designers, social media creators, students, and business professionals.
          </p>
        </div>

        <section className="space-y-3 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            1. Our Core Engineering Mandate: 100% Client-Side Execution
          </h2>
          <p>
            Most legacy online utility websites force you to submit forms to remote servers, wait for backend queue processing, or create an account just to split a PDF, convert an SVG, clean a list of lines, or calculate a loan prepayment schedule.
          </p>
          <p>
            UtilBox takes the opposite architectural approach: every single one of our {toolsRegistry.length} micro-tools runs 100% locally inside your web browser using pure TypeScript and JavaScript logic. When you merge or split PDFs, convert PNG/JPG/WebP/SVG images, paste confidential text into our Word Counter, or calculate profit margins, zero bytes of your input data are sent to an external API.
          </p>
        </section>

        <section className="space-y-3 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            2. Five Focused Utility Categories ({toolsRegistry.length} Tools)
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pt-2">
            {CATEGORIES.map((cat) => (
              <SmartLink
                key={cat.slug}
                href={`/${cat.slug}`}
                onNavigate={onNavigate}
                className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 hover:border-blue-500 transition-colors"
              >
                <div className="text-sm font-bold text-slate-900 dark:text-white">
                  {cat.shortName} ({getToolsByCategory(cat.slug).length})
                </div>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {cat.description}
                </p>
              </SmartLink>
            ))}
          </div>
        </section>

        <section className="space-y-3 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            3. Built for Speed, Accessibility &amp; Zero Bloat
          </h2>
          <p>
            We format every numerical readout with tabular numerals (<code>font-variant-numeric: tabular-nums</code>) so digits never jitter during live typing. Every tool page includes a one-click &ldquo;Load Sample&rdquo; button for immediate testing, keyboard-friendly controls, and practical usage guides.
          </p>
        </section>
      </article>
    </div>
  );
};

export const PrivacyPolicyPage: React.FC<PageProps> = ({ onNavigate }) => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-slate-500 mb-4">
        <SmartLink href="/" onNavigate={onNavigate} className="hover:text-slate-900 dark:hover:text-white">
          Home
        </SmartLink>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="font-medium text-slate-900 dark:text-white">Privacy Policy</span>
      </nav>

      <article className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-6 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            Privacy Policy
          </h1>
          <p className="mt-1 text-xs text-slate-500">
            Last Updated: December 1, 2026 · Canonical Domain: https://utilbox.fsite.workers.dev/
          </p>
        </div>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            1. Local In-Browser Tool Processing
          </h2>
          <p>
            All {toolsRegistry.length} PDF &amp; image tools, SVG utilities, text formatting utilities, creator tools, developer utilities, and financial/date calculators on UtilBox execute locally within your web browser. Any files, PDFs, images, text, SRT subtitles, URLs, dates, or numbers you open or paste into a tool workspace remain in your device’s volatile memory and are never transmitted to or stored on our servers.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            2. Local Storage &amp; User Preferences
          </h2>
          <p>
            UtilBox uses browser <code>localStorage</code> solely to remember non-personal user interface preferences, such as your chosen Light Mode or Dark Mode theme setting. You can clear this preference at any time through your browser settings.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            3. Server Logs, Analytics &amp; Cookies
          </h2>
          <p>
            Like standard edge-hosted web applications running on Cloudflare Workers, minimal technical request metadata (such as anonymised IP address, browser user-agent, requested URL slug, and timestamp) may be processed at the edge network layer to prevent abuse, mitigate DDoS attacks, and monitor aggregate site availability.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            4. Advertising &amp; Third-Party Display Partners (Google AdSense Readiness)
          </h2>
          <p>
            To keep UtilBox 100% free without registration walls, we may display contextual or programmatic advertisements provided by third-party ad networks such as Google AdSense.
          </p>
          <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm">
            <li>
              Third-party vendors, including Google, use cookies to serve ads based on a user’s prior visits to this website or other websites on the internet.
            </li>
            <li>
              Google’s use of advertising cookies enables it and its partners to serve relevant ads to users based on their visit to UtilBox and/or other sites on the Internet.
            </li>
            <li>
              Users may opt out of personalized advertising by visiting{' '}
              <a
                href="https://www.google.com/settings/ads"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 dark:text-blue-400 underline"
              >
                Google Ads Settings
              </a>{' '}
              or{' '}
              <a
                href="https://www.aboutads.info"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 dark:text-blue-400 underline"
              >
                www.aboutads.info
              </a>
              .
            </li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            5. Contact Information
          </h2>
          <p>
            If you have any questions regarding this Privacy Policy or our client-side architecture, please reach out via our{' '}
            <SmartLink href="/contact" onNavigate={onNavigate} className="text-blue-600 dark:text-blue-400 underline">
              Contact Page
            </SmartLink>{' '}
            or email <code>privacy@utilbox.fsite.workers.dev</code>.
          </p>
        </section>
      </article>
    </div>
  );
};

export const TermsOfUsePage: React.FC<PageProps> = ({ onNavigate }) => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-slate-500 mb-4">
        <SmartLink href="/" onNavigate={onNavigate} className="hover:text-slate-900 dark:hover:text-white">
          Home
        </SmartLink>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="font-medium text-slate-900 dark:text-white">Terms of Use</span>
      </nav>

      <article className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-6 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            Terms of Use &amp; Utility Disclaimer
          </h1>
          <p className="mt-1 text-xs text-slate-500">
            Effective Date: December 1, 2026
          </p>
        </div>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            1. Acceptance of Terms
          </h2>
          <p>
            By accessing and using UtilBox (<code>https://utilbox.fsite.workers.dev/</code>), you agree to comply with these Terms of Use. All utilities are provided free of charge for personal, academic, creator, and commercial productivity use.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            2. Informational &amp; Utility Nature of Calculators
          </h2>
          <p>
            Our financial, tax (GST), loan prepayment, academic (CGPA), and date calculators are provided strictly for general informational and planning purposes. They do not constitute certified financial, tax, accounting, or legal advice. Always verify critical tax filings, loan amortization contracts, and academic transcripts with your institution or qualified advisor.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            3. No Warranty &amp; Limitation of Liability
          </h2>
          <p>
            UtilBox and its {toolsRegistry.length} browser utilities are provided &ldquo;AS IS&rdquo; without warranties of any kind, whether express or implied. While every formula and text transformation algorithm is rigorously tested against edge cases, users are solely responsible for verifying outputs before publishing content or executing financial transactions.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            4. Acceptable Use
          </h2>
          <p>
            You agree not to attempt to disrupt the availability of UtilBox edge workers, scrape pages via automated abusive botnets that violate our <code>robots.txt</code> guidelines, or misrepresent UtilBox ownership.
          </p>
        </section>
      </article>
    </div>
  );
};

export const ContactPage: React.FC<PageProps> = ({ onNavigate }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Tool Request');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-slate-500 mb-4">
        <SmartLink href="/" onNavigate={onNavigate} className="hover:text-slate-900 dark:hover:text-white">
          Home
        </SmartLink>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="font-medium text-slate-900 dark:text-white">Contact</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4">
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            Contact UtilBox
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            Have an idea for a new client-side browser utility, spotted an edge-case calculation bug, or want to share feedback? We read every message.
          </p>

          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-3 text-xs">
            <div>
              <div className="font-semibold text-slate-900 dark:text-white">General &amp; Tool Requests</div>
              <div className="font-mono text-blue-600 dark:text-blue-400 mt-0.5">
                hello@utilbox.fsite.workers.dev
              </div>
            </div>
            <div>
              <div className="font-semibold text-slate-900 dark:text-white">Privacy &amp; Legal Inquiries</div>
              <div className="font-mono text-blue-600 dark:text-blue-400 mt-0.5">
                privacy@utilbox.fsite.workers.dev
              </div>
            </div>
            <div>
              <div className="font-semibold text-slate-900 dark:text-white">Response Time</div>
              <div className="text-slate-600 dark:text-slate-400 mt-0.5">
                Within 1–2 business days
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          {submitted ? (
            <div className="py-8 text-center space-y-3">
              <CheckCircle2 className="w-10 h-10 text-emerald-600 dark:text-emerald-400 mx-auto" />
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Feedback Prepared!
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-400 max-w-md mx-auto leading-relaxed">
                Because UtilBox runs 100% client-side with zero backend tracking servers, you can send your formatted message directly via your email client below or submit another note.
              </p>
              <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                <a
                  href={`mailto:hello@utilbox.fsite.workers.dev?subject=${encodeURIComponent(
                    `[UtilBox ${topic}] from ${name || 'User'}`
                  )}&body=${encodeURIComponent(
                    `Name: ${name}\nEmail: ${email}\nTopic: ${topic}\n\n${message}`
                  )}`}
                  className="px-4 py-2 text-xs font-semibold rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors"
                >
                  Open in Email Client
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setMessage('');
                  }}
                  className="px-4 py-2 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                >
                  Send Another Message
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                Send a Message or Request a Tool
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Rivera"
                    className="w-full px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@example.com"
                    className="w-full px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Topic
                </label>
                <select
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm"
                >
                  <option value="Tool Request">Request a New Micro-Tool</option>
                  <option value="Bug Report">Report a Calculation or Formatting Bug</option>
                  <option value="General Feedback">General Feedback</option>
                  <option value="Business Inquiry">Partnership / Inquiry</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Message *
                </label>
                <textarea
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Describe the utility or calculation you would like to see..."
                  className="w-full p-3.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm"
                />
              </div>

              <button
                type="submit"
                className="px-5 py-2.5 text-xs font-semibold rounded-lg bg-blue-600 hover:bg-blue-700 text-white transition-colors cursor-pointer"
              >
                Continue &amp; Send Feedback
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export const NotFoundPage: React.FC<PageProps> = ({ onNavigate }) => {
  const popular = toolsRegistry.filter((t) => t.popular).slice(0, 6);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
      <div className="p-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center space-y-4">
        <div className="text-xs font-mono font-semibold text-blue-600 dark:text-blue-400">
          HTTP 404 · ROUTE NOT FOUND
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
          We couldn&rsquo;t find that utility page
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 max-w-lg mx-auto">
          Every UtilBox tool lives at a clean top-level slug directly under the domain root (for example, <code>/word-character-counter</code> or <code>/gst-calculator</code>).
        </p>

        <div className="pt-3 flex flex-wrap items-center justify-center gap-3">
          <SmartLink
            href="/"
            onNavigate={onNavigate}
            className="px-4 py-2.5 text-xs font-semibold rounded-lg bg-blue-600 hover:bg-blue-700 text-white transition-colors"
          >
            Back to All {toolsRegistry.length} Tools
          </SmartLink>
          {CATEGORIES.map((cat) => (
            <SmartLink
              key={cat.slug}
              href={`/${cat.slug}`}
              onNavigate={onNavigate}
              className="px-3.5 py-2.5 text-xs font-medium rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 transition-colors"
            >
              {cat.shortName}
            </SmartLink>
          ))}
        </div>
      </div>

      <div className="mt-8">
        <h2 className="text-sm font-bold text-slate-900 dark:text-white mb-3">
          Popular Direct-Access Utilities
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
          {popular.map((tool) => (
            <SmartLink
              key={tool.slug}
              href={`/${tool.slug}`}
              onNavigate={onNavigate}
              className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-blue-500 transition-colors flex items-center justify-between text-xs font-semibold text-slate-800 dark:text-slate-200"
            >
              <span>{tool.shortTitle}</span>
              <ArrowRight className="w-3.5 h-3.5 text-blue-600" />
            </SmartLink>
          ))}
        </div>
      </div>
    </div>
  );
};
