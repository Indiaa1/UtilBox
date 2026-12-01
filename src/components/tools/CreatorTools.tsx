import React, { useState, useMemo } from 'react';
import { WorkspaceToolbar, CopyButton } from '../ui/ToolActionToolbar';
import { Plus, Trash2 } from 'lucide-react';

// 11. YouTube Chapter Timestamp Generator (/youtube-timestamp-generator)
interface ChapterRow {
  id: string;
  time: string;
  title: string;
}

function parseTimeToSeconds(timeStr: string): number | null {
  const clean = timeStr.trim();
  const match = clean.match(/^(?:(\d{1,2}):)?(\d{1,2}):(\d{2})$/);
  if (!match) return null;
  const hours = match[1] ? parseInt(match[1], 10) : 0;
  const minutes = parseInt(match[2], 10);
  const seconds = parseInt(match[3], 10);
  if (minutes >= 60 || seconds >= 60) return null;
  return hours * 3600 + minutes * 60 + seconds;
}

export const YoutubeTimestampGeneratorTool: React.FC = () => {
  const [chapters, setChapters] = useState<ChapterRow[]>([
    { id: '1', time: '00:00', title: 'Introduction & Overview' },
    { id: '2', time: '01:45', title: 'Core Setup & Prerequisites' },
    { id: '3', time: '04:20', title: 'Live Walkthrough & Best Practices' },
    { id: '4', time: '08:15', title: 'Final Summary & Next Steps' },
  ]);
  const [separator, setSeparator] = useState<' - ' | ' ' | ' — '>(' - ');

  const validation = useMemo(() => {
    const issues: string[] = [];
    const validRows = chapters.filter((c) => c.time.trim() || c.title.trim());

    if (validRows.length < 3) {
      issues.push('YouTube requires at least 3 chapter timestamps for video chapters to appear.');
    }

    const firstSec = validRows[0] ? parseTimeToSeconds(validRows[0].time) : null;
    if (firstSec !== 0) {
      issues.push('The first chapter must start at exactly 00:00.');
    }

    let prevSec = -1;
    validRows.forEach((row, index) => {
      const sec = parseTimeToSeconds(row.time);
      if (sec === null) {
        issues.push(`Row ${index + 1}: "${row.time}" is not a valid MM:SS or HH:MM:SS timestamp.`);
      } else {
        if (prevSec >= 0 && sec <= prevSec) {
          issues.push(`Row ${index + 1} (${row.time}) must be in chronological ascending order.`);
        } else if (prevSec >= 0 && sec - prevSec < 10) {
          issues.push(`Row ${index + 1} is less than 10 seconds after the previous chapter (YouTube minimum is 10s).`);
        }
        prevSec = sec;
      }
    });

    const formatted = validRows
      .map((r) => `${r.time.trim()}${separator}${r.title.trim() || 'Untitled Chapter'}`)
      .join('\n');

    return { issues, formatted, count: validRows.length };
  }, [chapters, separator]);

  const addRow = () => {
    setChapters((prev) => [
      ...prev,
      { id: String(Date.now()), time: '10:00', title: 'New Section Title' },
    ]);
  };

  const updateRow = (id: string, field: 'time' | 'title', value: string) => {
    setChapters((prev) =>
      prev.map((r) => (r.id === id ? { ...r, [field]: value } : r))
    );
  };

  const removeRow = (id: string) => {
    setChapters((prev) => (prev.length > 1 ? prev.filter((r) => r.id !== id) : prev));
  };

  const loadSample = () => {
    setChapters([
      { id: '1', time: '00:00', title: 'Why Client-Side Tools Matter' },
      { id: '2', time: '01:30', title: 'Configuring Cloudflare Workers Routing' },
      { id: '3', time: '04:15', title: 'Adding Prerendered SEO Metadata' },
      { id: '4', time: '07:50', title: 'Verifying Sitemap in Search Console' },
      { id: '5', time: '10:05', title: 'Conclusion & Production Checklist' },
    ]);
  };

  return (
    <div>
      <WorkspaceToolbar
        onLoadSample={loadSample}
        onClear={() => setChapters([{ id: '1', time: '00:00', title: '' }])}
        copyText={validation.formatted}
        copyLabel="Copy YouTube Chapters"
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 space-y-2.5">
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
              Chapters List (MM:SS or HH:MM:SS)
            </span>
            <div className="flex items-center gap-2 text-xs">
              <span className="text-slate-500">Separator:</span>
              <select
                value={separator}
                onChange={(e) => setSeparator(e.target.value as ' - ' | ' ' | ' — ')}
                className="px-2 py-1 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900"
              >
                <option value=" - ">00:00 - Title</option>
                <option value=" ">00:00 Title</option>
                <option value=" — ">00:00 — Title</option>
              </select>
            </div>
          </div>

          {chapters.map((row, idx) => (
            <div key={row.id} className="flex items-center gap-2">
              <span className="text-xs font-mono text-slate-400 w-5 tabular-nums">
                {idx + 1}.
              </span>
              <input
                type="text"
                value={row.time}
                onChange={(e) => updateRow(row.id, 'time', e.target.value)}
                placeholder="00:00"
                className="w-24 px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm font-mono tabular-nums"
              />
              <input
                type="text"
                value={row.title}
                onChange={(e) => updateRow(row.id, 'title', e.target.value)}
                placeholder="Chapter title..."
                className="flex-1 px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm"
              />
              <button
                type="button"
                onClick={() => removeRow(row.id)}
                aria-label="Remove chapter"
                className="p-2 text-slate-400 hover:text-rose-600 transition-colors cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}

          <button
            type="button"
            onClick={addRow}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 mt-2 text-xs font-semibold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/40 hover:bg-blue-100 dark:hover:bg-blue-950/70 rounded-lg transition-colors cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Chapter Row</span>
          </button>
        </div>

        <div className="lg:col-span-5">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
              Ready-to-Paste Description Block
            </span>
            <span
              className={`text-xs font-medium ${
                validation.issues.length === 0
                  ? 'text-emerald-600 dark:text-emerald-400'
                  : 'text-amber-600 dark:text-amber-400'
              }`}
            >
              {validation.issues.length === 0
                ? 'Valid YouTube Format'
                : `${validation.issues.length} Validation Notice(s)`}
            </span>
          </div>

          <textarea
            rows={8}
            readOnly
            value={validation.formatted}
            className="w-full p-3.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 text-sm font-mono focus:outline-none"
          />

          {validation.issues.length > 0 && (
            <div className="mt-3 p-3 rounded-lg bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/60 text-xs text-amber-800 dark:text-amber-300 space-y-1">
              {validation.issues.map((issue, i) => (
                <div key={i}>• {issue}</div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// 12. Instagram & LinkedIn Line Break Formatter (/social-line-break-formatter)
export const SocialLineBreakFormatterTool: React.FC = () => {
  const [input, setInput] = useState('');
  const [useInvisibleSpacer, setUseInvisibleSpacer] = useState(true);

  const formatted = useMemo(() => {
    if (!input) return '';
    const lines = input.split(/\r\n|\r|\n/).map((l) => l.trim());
    if (useInvisibleSpacer) {
      return lines.map((line) => (line === '' ? '\u2800' : line)).join('\n');
    }
    return lines.join('\n').replace(/\n{3,}/g, '\n\n');
  }, [input, useInvisibleSpacer]);

  return (
    <div>
      <WorkspaceToolbar
        onLoadSample={() =>
          setInput(
            `3 lessons from shipping 30 browser micro-tools in a single sprint:\n\n1. Zero external API dependencies means zero downtime.\n\n2. Tabular numerals stop layout jitter during live calculations.\n\n3. Clean URL slugs outperform cluttered subfolders.\n\nWhich tool are you testing first? 👇`
          )
        }
        onClear={() => setInput('')}
        copyText={formatted}
        copyLabel="Copy Caption with Clean Line Breaks"
      />

      <div className="flex flex-wrap items-center justify-between gap-4 mb-4 p-3 rounded-lg bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 text-xs">
        <label className="inline-flex items-center gap-2 cursor-pointer text-slate-700 dark:text-slate-300">
          <input
            type="checkbox"
            checked={useInvisibleSpacer}
            onChange={(e) => setUseInvisibleSpacer(e.target.checked)}
          />
          <span>
            Insert invisible Braille spacer (<code>U+2800</code>) on blank lines so Instagram & LinkedIn never collapse paragraphs
          </span>
        </label>
        <span className="text-slate-500 tabular-nums">
          Length: <strong className="text-slate-900 dark:text-white">{formatted.length}</strong> chars
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
            Draft Social Post / Caption
          </label>
          <textarea
            rows={9}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Write or paste your Instagram caption or LinkedIn post with normal empty lines..."
            className="w-full p-3.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
            Collapse-Proof Formatted Output
          </label>
          <textarea
            rows={9}
            readOnly
            value={formatted}
            placeholder="Formatted caption ready to copy and paste directly into Instagram or LinkedIn..."
            className="w-full p-3.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 text-sm focus:outline-none"
          />
        </div>
      </div>
    </div>
  );
};

// 13. Social Media Character Limit Checker (/social-character-limit-checker)
const PLATFORM_LIMITS = [
  { name: 'X / Twitter Post', limit: 280 },
  { name: 'Instagram Bio', limit: 150 },
  { name: 'Instagram Caption', limit: 2200 },
  { name: 'LinkedIn Post', limit: 3000 },
  { name: 'LinkedIn Headline', limit: 220 },
  { name: 'YouTube Video Title', limit: 100 },
  { name: 'YouTube Description', limit: 5000 },
  { name: 'TikTok Caption', limit: 4000 },
];

export const SocialCharacterLimitCheckerTool: React.FC = () => {
  const [text, setText] = useState('');

  const len = text.length;

  return (
    <div>
      <WorkspaceToolbar
        onLoadSample={() =>
          setText(
            `Just launched UtilBox: 30 fast, privacy-first browser utilities & calculators running 100% client-side with zero API latency. Check your social character limits, clean SRT subtitles, and calculate GST or loan prepayments in real time!`
          )
        }
        onClear={() => setText('')}
        copyText={text}
        copyLabel="Copy Post Text"
      />

      <div className="mb-5">
        <div className="flex items-center justify-between mb-1.5">
          <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
            Post, Title, or Bio Draft
          </label>
          <span className="text-xs font-mono tabular-nums text-slate-600 dark:text-slate-400">
            Current Count: <strong className="text-slate-900 dark:text-white">{len.toLocaleString()}</strong> characters
          </span>
        </div>
        <textarea
          rows={5}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type or paste your social media post, title, or bio to inspect platform limits..."
          className="w-full p-3.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {PLATFORM_LIMITS.map((p) => {
          const remaining = p.limit - len;
          const pct = Math.min(100, Math.round((len / p.limit) * 100));
          const isOver = remaining < 0;
          const isNear = !isOver && pct >= 85;

          return (
            <div
              key={p.name}
              className={`p-3.5 rounded-lg border ${
                isOver
                  ? 'border-rose-300 dark:border-rose-800 bg-rose-50/60 dark:bg-rose-950/25'
                  : isNear
                  ? 'border-amber-300 dark:border-amber-800 bg-amber-50/60 dark:bg-amber-950/25'
                  : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60'
              }`}
            >
              <div className="flex items-center justify-between text-xs font-semibold text-slate-800 dark:text-slate-200 mb-1">
                <span>{p.name}</span>
                <span className="font-mono tabular-nums text-slate-500">
                  {len}/{p.limit}
                </span>
              </div>
              <div className="w-full h-1.5 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden my-2">
                <div
                  className={`h-full transition-all ${
                    isOver
                      ? 'bg-rose-600'
                      : isNear
                      ? 'bg-amber-500'
                      : 'bg-blue-600'
                  }`}
                  style={{ width: `${pct}%` }}
                />
              </div>
              <div
                className={`text-xs font-mono tabular-nums ${
                  isOver
                    ? 'text-rose-600 dark:text-rose-400 font-semibold'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                {isOver
                  ? `${Math.abs(remaining)} chars over limit`
                  : `${remaining} chars remaining`}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// 14. Hashtag Cleaner & Duplicate Remover (/hashtag-cleaner)
export const HashtagCleanerTool: React.FC = () => {
  const [input, setInput] = useState('');
  const [outputFormat, setOutputFormat] = useState<'space' | 'newline'>('space');
  const [lowercaseAll, setLowercaseAll] = useState(false);

  const result = useMemo(() => {
    if (!input.trim()) {
      return { output: '', totalFound: 0, uniqueCount: 0, duplicatesRemoved: 0 };
    }
    const rawTokens = input
      .split(/[\s,;]+/)
      .map((t) => t.trim())
      .filter(Boolean);

    const seen = new Set<string>();
    const uniqueTags: string[] = [];
    let totalFound = 0;

    for (const token of rawTokens) {
      const cleanWord = token.replace(/^#+/, '').replace(/[^a-zA-Z0-9_]/g, '');
      if (!cleanWord) continue;
      totalFound++;
      const key = cleanWord.toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        const finalTag = `#${lowercaseAll ? key : cleanWord}`;
        uniqueTags.push(finalTag);
      }
    }

    return {
      output: uniqueTags.join(outputFormat === 'space' ? ' ' : '\n'),
      totalFound,
      uniqueCount: uniqueTags.length,
      duplicatesRemoved: totalFound - uniqueTags.length,
    };
  }, [input, outputFormat, lowercaseAll]);

  return (
    <div>
      <WorkspaceToolbar
        onLoadSample={() =>
          setInput(
            `#WebDev #TypeScript #ReactJS #webdev #CloudflareWorkers #SEO #typescript #Frontend #IndieHacker #seo`
          )
        }
        onClear={() => setInput('')}
        copyText={result.output}
        copyLabel="Copy Cleaned Hashtags"
      />

      <div className="flex flex-wrap items-center gap-5 mb-4 p-3 rounded-lg bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 text-xs">
        <div className="flex items-center gap-2">
          <span className="font-medium text-slate-700 dark:text-slate-300">Separator:</span>
          <select
            value={outputFormat}
            onChange={(e) => setOutputFormat(e.target.value as 'space' | 'newline')}
            className="px-2 py-1 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900"
          >
            <option value="space">Space-separated (#tag1 #tag2)</option>
            <option value="newline">One hashtag per line</option>
          </select>
        </div>

        <label className="inline-flex items-center gap-2 cursor-pointer text-slate-700 dark:text-slate-300">
          <input
            type="checkbox"
            checked={lowercaseAll}
            onChange={(e) => setLowercaseAll(e.target.checked)}
          />
          <span>Convert all tags to lowercase</span>
        </label>

        <div className="ml-auto flex items-center gap-3 tabular-nums text-slate-600 dark:text-slate-400">
          <span>
            Unique Tags:{' '}
            <strong
              className={
                result.uniqueCount > 30
                  ? 'text-rose-600 dark:text-rose-400'
                  : 'text-emerald-600 dark:text-emerald-400'
              }
            >
              {result.uniqueCount}
            </strong>{' '}
            / 30 IG Max
          </span>
          <span>·</span>
          <span>Duplicates Removed: <strong>{result.duplicatesRemoved}</strong></span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
            Raw Hashtags or Words
          </label>
          <textarea
            rows={7}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Paste hashtags or keywords separated by spaces, commas, or new lines..."
            className="w-full p-3.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
            Deduplicated & Normalized Hashtags
          </label>
          <textarea
            rows={7}
            readOnly
            value={result.output}
            placeholder="#cleaned #hashtags #appear #here"
            className="w-full p-3.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-blue-700 dark:text-blue-400 text-sm font-mono focus:outline-none"
          />
        </div>
      </div>
    </div>
  );
};

// 15. YouTube Description & Bio Safe-Previewer (/description-fold-previewer)
export const DescriptionFoldPreviewerTool: React.FC = () => {
  const [text, setText] = useState('');

  const previews = useMemo(() => {
    const lines = text ? text.split(/\r\n|\r|\n/) : [];
    // YouTube Above-the-Fold: ~150 chars or first 2-3 lines
    const ytCharsCutoff = 150;
    const ytAboveFold =
      text.length > ytCharsCutoff
        ? text.slice(0, ytCharsCutoff)
        : lines.slice(0, 3).join('\n');

    // Instagram Caption fold: ~125 chars or first 2 lines
    const igCharsCutoff = 125;
    const igAboveFold =
      text.length > igCharsCutoff
        ? text.slice(0, igCharsCutoff)
        : lines.slice(0, 2).join('\n');

    // LinkedIn Post fold: ~210 chars or first 3 lines
    const liCharsCutoff = 210;
    const liAboveFold =
      text.length > liCharsCutoff
        ? text.slice(0, liCharsCutoff)
        : lines.slice(0, 3).join('\n');

    return { ytAboveFold, igAboveFold, liAboveFold };
  }, [text]);

  return (
    <div>
      <WorkspaceToolbar
        onLoadSample={() =>
          setText(
            `Try all 30 free client-side utilities at https://utilbox.fsite.workers.dev/ — zero sign-up required!\n\nIn this tutorial, we break down how to structure high-speed browser micro-tools, validate YouTube chapter timestamps, and optimize above-the-fold hooks.\n\n00:00 - Introduction\n02:15 - Architecture Overview`
          )
        }
        onClear={() => setText('')}
        copyText={text}
        copyLabel="Copy Description"
      />

      <div className="mb-5">
        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
          Draft Video Description or Social Post
        </label>
        <textarea
          rows={6}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Write your opening hook, primary CTA link, and full description..."
          className="w-full p-3.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-800 dark:text-slate-200 mb-2">
            <span>YouTube Description Fold</span>
            <span className="font-mono text-slate-500">~150 chars</span>
          </div>
          <p className="text-xs text-slate-700 dark:text-slate-300 whitespace-pre-wrap leading-relaxed">
            {previews.ytAboveFold || 'Your first 2 lines (~150 characters) appear here before "...more".'}
            {text.length > 150 && (
              <span className="font-semibold text-slate-900 dark:text-white"> ...more</span>
            )}
          </p>
        </div>

        <div className="p-4 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-800 dark:text-slate-200 mb-2">
            <span>Instagram Feed Fold</span>
            <span className="font-mono text-slate-500">~125 chars</span>
          </div>
          <p className="text-xs text-slate-700 dark:text-slate-300 whitespace-pre-wrap leading-relaxed">
            {previews.igAboveFold || 'Your opening hook (~125 characters) appears here before "... more".'}
            {text.length > 125 && (
              <span className="text-slate-500"> ... more</span>
            )}
          </p>
        </div>

        <div className="p-4 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-800 dark:text-slate-200 mb-2">
            <span>LinkedIn Feed Fold</span>
            <span className="font-mono text-slate-500">~210 chars</span>
          </div>
          <p className="text-xs text-slate-700 dark:text-slate-300 whitespace-pre-wrap leading-relaxed">
            {previews.liAboveFold || 'Your first 3 lines (~210 characters) appear here before "...see more".'}
            {text.length > 210 && (
              <span className="text-blue-600 dark:text-blue-400"> ...see more</span>
            )}
          </p>
        </div>
      </div>
    </div>
  );
};

// 16. Video Aspect Ratio & Resolution Calculator (/aspect-ratio-calculator)
function gcd(a: number, b: number): number {
  return b === 0 ? a : gcd(b, a % b);
}

export const AspectRatioCalculatorTool: React.FC = () => {
  const [ratioW, setRatioW] = useState(16);
  const [ratioH, setRatioH] = useState(9);
  const [width, setWidth] = useState(1920);
  const [height, setHeight] = useState(1080);

  const applyPresetRatio = (rw: number, rh: number) => {
    setRatioW(rw);
    setRatioH(rh);
    setHeight(Math.round((width * rh) / rw));
  };

  const handleWidthChange = (newW: number) => {
    const safeW = Math.max(0, newW);
    setWidth(safeW);
    if (ratioW > 0) {
      setHeight(Math.round((safeW * ratioH) / ratioW));
    }
  };

  const handleHeightChange = (newH: number) => {
    const safeH = Math.max(0, newH);
    setHeight(safeH);
    if (ratioH > 0) {
      setWidth(Math.round((safeH * ratioW) / ratioH));
    }
  };

  const simplified = useMemo(() => {
    if (width <= 0 || height <= 0) return '0:0';
    const divisor = gcd(Math.round(width), Math.round(height));
    return `${Math.round(width) / divisor}:${Math.round(height) / divisor}`;
  }, [width, height]);

  const totalPixels = width * height;
  const megapixels = (totalPixels / 1_000_000).toFixed(2);

  return (
    <div>
      <WorkspaceToolbar
        onLoadSample={() => {
          setRatioW(9);
          setRatioH(16);
          setWidth(1080);
          setHeight(1920);
        }}
        onClear={() => {
          setRatioW(16);
          setRatioH(9);
          setWidth(1920);
          setHeight(1080);
        }}
        copyText={`${width}x${height} (${ratioW}:${ratioH})`}
        copyLabel="Copy Dimensions"
      />

      <div className="flex flex-wrap items-center gap-2 mb-5">
        <span className="text-xs font-semibold text-slate-600 dark:text-slate-400 mr-1">
          Presets:
        </span>
        {[
          { label: '16:9 (YouTube / Widescreen)', w: 16, h: 9 },
          { label: '9:16 (Shorts / Reels / TikTok)', w: 9, h: 16 },
          { label: '1:1 (Square Post)', w: 1, h: 1 },
          { label: '4:5 (IG Portrait)', w: 4, h: 5 },
          { label: '21:9 (Ultrawide)', w: 21, h: 9 },
          { label: '4:3 (Classic)', w: 4, h: 3 },
        ].map((preset) => (
          <button
            key={preset.label}
            type="button"
            onClick={() => applyPresetRatio(preset.w, preset.h)}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
              ratioW === preset.w && ratioH === preset.h
                ? 'bg-blue-600 text-white border-blue-600'
                : 'bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100'
            }`}
          >
            {preset.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div className="p-4 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/50 space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Aspect Ratio Width
              </label>
              <input
                type="number"
                min={1}
                value={ratioW}
                onChange={(e) => {
                  const rw = Math.max(1, Number(e.target.value) || 1);
                  setRatioW(rw);
                  setHeight(Math.round((width * ratioH) / rw));
                }}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm font-mono tabular-nums"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Aspect Ratio Height
              </label>
              <input
                type="number"
                min={1}
                value={ratioH}
                onChange={(e) => {
                  const rh = Math.max(1, Number(e.target.value) || 1);
                  setRatioH(rh);
                  setHeight(Math.round((width * rh) / ratioW));
                }}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm font-mono tabular-nums"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Pixel Width (px)
              </label>
              <input
                type="number"
                min={1}
                value={width}
                onChange={(e) => handleWidthChange(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm font-mono tabular-nums"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Pixel Height (px)
              </label>
              <input
                type="number"
                min={1}
                value={height}
                onChange={(e) => handleHeightChange(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm font-mono tabular-nums"
              />
            </div>
          </div>
        </div>

        <div className="p-4 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 flex flex-col justify-between">
          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-900">
              <div className="text-xs text-slate-500">Resolution</div>
              <div className="text-lg font-bold text-slate-900 dark:text-white font-mono tabular-nums mt-0.5">
                {width} × {height}
              </div>
            </div>
            <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-900">
              <div className="text-xs text-slate-500">Exact Ratio</div>
              <div className="text-lg font-bold text-blue-600 dark:text-blue-400 font-mono tabular-nums mt-0.5">
                {simplified}
              </div>
            </div>
            <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-900">
              <div className="text-xs text-slate-500">Megapixels</div>
              <div className="text-lg font-bold text-slate-900 dark:text-white font-mono tabular-nums mt-0.5">
                {megapixels} MP
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-200 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400">
            <div className="font-semibold text-slate-800 dark:text-slate-200 mb-1.5">
              Standard Resolutions for {ratioW}:{ratioH}:
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 font-mono tabular-nums">
              {[720, 1080, 1440, 2160].map((base) => {
                const w = ratioW >= ratioH ? Math.round((base * ratioW) / ratioH) : base;
                const h = ratioW >= ratioH ? base : Math.round((base * ratioH) / ratioW);
                return (
                  <button
                    key={base}
                    type="button"
                    onClick={() => {
                      setWidth(w);
                      setHeight(h);
                    }}
                    className="px-2 py-1.5 rounded bg-slate-100 dark:bg-slate-900 hover:bg-blue-50 dark:hover:bg-blue-950/50 text-center cursor-pointer"
                  >
                    {w}×{h}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// 17. SRT Subtitle Cleaner & Text Extractor (/srt-to-plain-text)
export const SrtToPlainTextTool: React.FC = () => {
  const [srtInput, setSrtInput] = useState('');
  const [mergeParagraphs, setMergeParagraphs] = useState(true);
  const [stripHtmlTags, setStripHtmlTags] = useState(true);

  const plainText = useMemo(() => {
    if (!srtInput.trim()) return '';
    let lines = srtInput.split(/\r\n|\r|\n/);

    lines = lines.filter((line) => {
      const trimmed = line.trim();
      if (!trimmed) return false;
      if (/^WEBVTT/i.test(trimmed)) return false;
      if (/^\d+$/.test(trimmed)) return false;
      if (/\d{2}:\d{2}:\d{2}[.,]\d{3}\s*-->\s*\d{2}:\d{2}:\d{2}[.,]\d{3}/.test(trimmed)) {
        return false;
      }
      if (/\d{2}:\d{2}[.,]\d{3}\s*-->\s*\d{2}:\d{2}[.,]\d{3}/.test(trimmed)) {
        return false;
      }
      return true;
    });

    let cleanedLines = lines.map((l) => {
      let s = l.trim();
      if (stripHtmlTags) {
        s = s.replace(/<[^>]*>/g, '');
      }
      return s;
    });

    if (mergeParagraphs) {
      return cleanedLines.join(' ').replace(/\s{2,}/g, ' ').trim();
    }
    return cleanedLines.join('\n');
  }, [srtInput, mergeParagraphs, stripHtmlTags]);

  const loadSample = () => {
    setSrtInput(
      `1\n00:00:00,000 --> 00:00:03,400\nWelcome back to the channel! Today we are exploring\n\n2\n00:00:03,400 --> 00:00:07,120\nhow to convert raw SRT subtitle files into clean, readable\n\n3\n00:00:07,120 --> 00:00:11,000\nblog post transcripts in your browser with <i>zero</i> server uploads.`
    );
  };

  return (
    <div>
      <WorkspaceToolbar
        onLoadSample={loadSample}
        onClear={() => setSrtInput('')}
        copyText={plainText}
        copyLabel="Copy Clean Transcript"
      />

      <div className="flex flex-wrap items-center gap-5 mb-4 p-3 rounded-lg bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 text-xs">
        <label className="inline-flex items-center gap-2 cursor-pointer text-slate-700 dark:text-slate-300">
          <input
            type="checkbox"
            checked={mergeParagraphs}
            onChange={(e) => setMergeParagraphs(e.target.checked)}
          />
          <span>Merge caption lines into continuous flowing paragraph</span>
        </label>
        <label className="inline-flex items-center gap-2 cursor-pointer text-slate-700 dark:text-slate-300">
          <input
            type="checkbox"
            checked={stripHtmlTags}
            onChange={(e) => setStripHtmlTags(e.target.checked)}
          />
          <span>Remove subtitle styling tags (&lt;i&gt;, &lt;b&gt;, &lt;font&gt;)</span>
        </label>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
            Raw .SRT or .VTT Subtitle Content
          </label>
          <textarea
            rows={9}
            value={srtInput}
            onChange={(e) => setSrtInput(e.target.value)}
            placeholder="Paste raw .srt or .vtt subtitle text with sequence numbers and timecodes..."
            className="w-full p-3.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
            Extracted Plain Text Script
          </label>
          <textarea
            rows={9}
            readOnly
            value={plainText}
            placeholder="Clean spoken transcript without timecodes or line numbers..."
            className="w-full p-3.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 text-sm leading-relaxed focus:outline-none"
          />
        </div>
      </div>
    </div>
  );
};

// 18. Social Engagement Rate Calculator (/engagement-rate-calculator)
export const EngagementRateCalculatorTool: React.FC = () => {
  const [likes, setLikes] = useState(420);
  const [comments, setComments] = useState(48);
  const [shares, setShares] = useState(35);
  const [saves, setSaves] = useState(92);
  const [baseMetric, setBaseMetric] = useState(12500);
  const [mode, setMode] = useState<'followers' | 'reach'>('followers');

  const calc = useMemo(() => {
    const totalInteractions =
      Math.max(0, likes) +
      Math.max(0, comments) +
      Math.max(0, shares) +
      Math.max(0, saves);
    const rate =
      baseMetric > 0 ? (totalInteractions / baseMetric) * 100 : 0;

    let benchmark = 'Low (< 1%)';
    if (rate >= 6) benchmark = 'Viral / Very High (6%+)';
    else if (rate >= 3.5) benchmark = 'High Engagement (3.5% – 6%)';
    else if (rate >= 1) benchmark = 'Good / Industry Average (1% – 3.5%)';

    return {
      totalInteractions,
      rateStr: rate.toFixed(2),
      benchmark,
    };
  }, [likes, comments, shares, saves, baseMetric]);

  return (
    <div>
      <WorkspaceToolbar
        onLoadSample={() => {
          setLikes(840);
          setComments(76);
          setShares(64);
          setSaves(140);
          setBaseMetric(18000);
        }}
        onClear={() => {
          setLikes(0);
          setComments(0);
          setShares(0);
          setSaves(0);
          setBaseMetric(1000);
        }}
        copyText={`Engagement Rate (${mode}): ${calc.rateStr}% (${calc.totalInteractions} interactions / ${baseMetric} ${mode})`}
        copyLabel="Copy Engagement Report"
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Likes / Reactions
            </label>
            <input
              type="number"
              min={0}
              value={likes}
              onChange={(e) => setLikes(Number(e.target.value) || 0)}
              className="w-full px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm font-mono tabular-nums"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Comments / Replies
            </label>
            <input
              type="number"
              min={0}
              value={comments}
              onChange={(e) => setComments(Number(e.target.value) || 0)}
              className="w-full px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm font-mono tabular-nums"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Shares / Reposts
            </label>
            <input
              type="number"
              min={0}
              value={shares}
              onChange={(e) => setShares(Number(e.target.value) || 0)}
              className="w-full px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm font-mono tabular-nums"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Saves / Bookmarks
            </label>
            <input
              type="number"
              min={0}
              value={saves}
              onChange={(e) => setSaves(Number(e.target.value) || 0)}
              className="w-full px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm font-mono tabular-nums"
            />
          </div>

          <div className="sm:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-200 dark:border-slate-800">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Calculation Basis
              </label>
              <select
                value={mode}
                onChange={(e) => setMode(e.target.value as 'followers' | 'reach')}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm"
              >
                <option value="followers">By Total Followers (ER by Followers)</option>
                <option value="reach">By Post Reach / Impressions (ERR)</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                {mode === 'followers' ? 'Total Followers' : 'Post Reach / Impressions'}
              </label>
              <input
                type="number"
                min={1}
                value={baseMetric}
                onChange={(e) => setBaseMetric(Math.max(0, Number(e.target.value) || 0))}
                className="w-full px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm font-mono tabular-nums"
              />
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 p-5 rounded-lg bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 flex flex-col justify-between">
          <div>
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Engagement Rate ({mode === 'followers' ? 'by Followers' : 'by Reach'})
            </div>
            <div className="text-4xl font-bold text-blue-600 dark:text-blue-400 font-mono tabular-nums mt-1">
              {calc.rateStr}%
            </div>
            <div className="text-xs font-semibold text-slate-700 dark:text-slate-300 mt-2">
              Tier: {calc.benchmark}
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-slate-200 dark:border-slate-800 space-y-2 text-xs">
            <div className="flex justify-between">
              <span className="text-slate-500">Total Interactions:</span>
              <span className="font-mono font-semibold tabular-nums">
                {calc.totalInteractions.toLocaleString()}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Formula Used:</span>
              <span className="font-mono text-slate-700 dark:text-slate-300">
                (Interactions ÷ {mode === 'followers' ? 'Followers' : 'Reach'}) × 100
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// 19. Video Script Speaking Time Calculator (/script-speaking-time-calculator)
export const ScriptSpeakingTimeCalculatorTool: React.FC = () => {
  const [script, setScript] = useState('');
  const [wpm, setWpm] = useState(150);
  const [pauseSeconds, setPauseSeconds] = useState(0);

  const stats = useMemo(() => {
    const trimmed = script.trim();
    const words = trimmed ? trimmed.split(/\s+/).length : 0;
    const safeWpm = Math.max(30, wpm);
    const speakSeconds = Math.round((words / safeWpm) * 60) + Math.max(0, pauseSeconds);
    const mins = Math.floor(speakSeconds / 60);
    const secs = speakSeconds % 60;

    return {
      words,
      speakSeconds,
      formattedTime: `${mins}m ${secs}s`,
      clockFormat: `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`,
    };
  }, [script, wpm, pauseSeconds]);

  return (
    <div>
      <WorkspaceToolbar
        onLoadSample={() =>
          setScript(
            `In the next sixty seconds, let's look at why most YouTube Shorts and Instagram Reels lose viewer retention in the first three seconds. When your script opens with generic greetings instead of an immediate visual problem statement, viewers swipe away. Keep your pacing around 150 to 170 words per minute for crisp delivery.`
          )
        }
        onClear={() => setScript('')}
        copyText={`Script Length: ${stats.words} words | Speaking Duration (@ ${wpm} WPM): ${stats.formattedTime}`}
        copyLabel="Copy Timing Summary"
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
        <div className="p-3.5 rounded-lg bg-blue-50/70 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900/60">
          <div className="text-xs text-blue-700 dark:text-blue-300">Estimated Speaking Time</div>
          <div className="text-2xl font-bold text-blue-700 dark:text-blue-300 font-mono tabular-nums mt-0.5">
            {stats.formattedTime} <span className="text-sm font-normal">({stats.clockFormat})</span>
          </div>
        </div>
        <div className="p-3.5 rounded-lg bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800">
          <div className="text-xs text-slate-500">Script Word Count</div>
          <div className="text-2xl font-bold text-slate-900 dark:text-white font-mono tabular-nums mt-0.5">
            {stats.words.toLocaleString()} words
          </div>
        </div>
        <div className="p-3.5 rounded-lg bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800">
          <label className="block text-xs text-slate-500 mb-1">
            Speaking Pace (WPM) & B-Roll Buffer (sec)
          </label>
          <div className="flex items-center gap-2">
            <select
              value={wpm}
              onChange={(e) => setWpm(Number(e.target.value))}
              className="flex-1 px-2 py-1 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs"
            >
              <option value={125}>125 WPM (Slow / Documentary)</option>
              <option value={150}>150 WPM (Conversational)</option>
              <option value={175}>175 WPM (Energetic YouTube/Reels)</option>
              <option value={200}>200 WPM (Fast / Promo)</option>
            </select>
            <input
              type="number"
              min={0}
              value={pauseSeconds}
              onChange={(e) => setPauseSeconds(Number(e.target.value) || 0)}
              title="Extra pause seconds"
              placeholder="+sec"
              className="w-16 px-2 py-1 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-mono tabular-nums"
            />
          </div>
        </div>
      </div>

      <textarea
        rows={9}
        value={script}
        onChange={(e) => setScript(e.target.value)}
        placeholder="Paste your voiceover or video script here to measure exact speaking time..."
        className="w-full p-4 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 text-sm leading-relaxed focus:outline-none focus:ring-2 focus:ring-blue-600"
      />
    </div>
  );
};

// 20. UTM Campaign Link Builder (/utm-link-builder)
export const UtmLinkBuilderTool: React.FC = () => {
  const [baseUrl, setBaseUrl] = useState('https://utilbox.fsite.workers.dev/');
  const [source, setSource] = useState('newsletter');
  const [medium, setMedium] = useState('email');
  const [campaign, setCampaign] = useState('spring_product_launch');
  const [term, setTerm] = useState('');
  const [content, setContent] = useState('hero_cta_button');

  const built = useMemo(() => {
    const cleanBase = baseUrl.trim();
    if (!cleanBase) return { url: '', error: 'Enter a destination website URL.' };

    try {
      const normalized = /^https?:\/\//i.test(cleanBase)
        ? cleanBase
        : `https://${cleanBase}`;
      const urlObj = new URL(normalized);

      if (source.trim()) urlObj.searchParams.set('utm_source', source.trim());
      if (medium.trim()) urlObj.searchParams.set('utm_medium', medium.trim());
      if (campaign.trim()) urlObj.searchParams.set('utm_campaign', campaign.trim());
      if (term.trim()) urlObj.searchParams.set('utm_term', term.trim());
      if (content.trim()) urlObj.searchParams.set('utm_content', content.trim());

      return { url: urlObj.toString(), error: null };
    } catch {
      return { url: '', error: 'Please enter a valid base URL (e.g., https://example.com).' };
    }
  }, [baseUrl, source, medium, campaign, term, content]);

  return (
    <div>
      <WorkspaceToolbar
        onLoadSample={() => {
          setBaseUrl('https://utilbox.fsite.workers.dev/word-character-counter');
          setSource('youtube');
          setMedium('video_description');
          setCampaign('creator_toolkit_2026');
          setTerm('');
          setContent('pinned_link');
        }}
        onClear={() => {
          setBaseUrl('');
          setSource('');
          setMedium('');
          setCampaign('');
          setTerm('');
          setContent('');
        }}
        copyText={built.url}
        copyLabel="Copy Full UTM URL"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-5">
        <div className="md:col-span-2">
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
            Website Destination URL *
          </label>
          <input
            type="url"
            value={baseUrl}
            onChange={(e) => setBaseUrl(e.target.value)}
            placeholder="https://example.com/landing-page"
            className="w-full px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm font-mono"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
            Campaign Source (<code>utm_source</code>) *
          </label>
          <input
            type="text"
            value={source}
            onChange={(e) => setSource(e.target.value)}
            placeholder="e.g. google, newsletter, youtube, linkedin"
            className="w-full px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm font-mono"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
            Campaign Medium (<code>utm_medium</code>) *
          </label>
          <input
            type="text"
            value={medium}
            onChange={(e) => setMedium(e.target.value)}
            placeholder="e.g. cpc, email, social, referral"
            className="w-full px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm font-mono"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
            Campaign Name (<code>utm_campaign</code>) *
          </label>
          <input
            type="text"
            value={campaign}
            onChange={(e) => setCampaign(e.target.value)}
            placeholder="e.g. summer_sale, product_launch"
            className="w-full px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm font-mono"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
            Campaign Content (<code>utm_content</code>) & Term (<code>utm_term</code>)
          </label>
          <div className="grid grid-cols-2 gap-2">
            <input
              type="text"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="utm_content (optional)"
              className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm font-mono"
            />
            <input
              type="text"
              value={term}
              onChange={(e) => setTerm(e.target.value)}
              placeholder="utm_term (optional)"
              className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm font-mono"
            />
          </div>
        </div>
      </div>

      <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
        <div className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
          Generated Campaign Tracking URL
        </div>
        {built.error ? (
          <div className="text-xs text-rose-600 dark:text-rose-400">{built.error}</div>
        ) : (
          <div className="p-3 rounded bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs font-mono text-blue-600 dark:text-blue-400 break-all">
            {built.url}
          </div>
        )}
      </div>
    </div>
  );
};
