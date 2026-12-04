import React, { useState, useMemo, useRef } from 'react';
import { Upload } from 'lucide-react';
import { WorkspaceToolbar } from '../ui/ToolActionToolbar';

// 1. Word, Character & Reading Time Counter (/word-character-counter)
export const WordCharacterCounterTool: React.FC = () => {
  const [text, setText] = useState('');
  const [wpm, setWpm] = useState(200);
  const [speakWpm, setSpeakWpm] = useState(140);

  const stats = useMemo(() => {
    const trimmed = text.trim();
    const words = trimmed ? trimmed.split(/\s+/).length : 0;
    const charsWithSpaces = text.length;
    const charsWithoutSpaces = text.replace(/\s/g, '').length;
    const sentences = trimmed
      ? trimmed.split(/[.!?]+/).filter((s) => s.trim().length > 0).length
      : 0;
    const paragraphs = trimmed
      ? trimmed.split(/\n\s*\n/).filter((p) => p.trim().length > 0).length
      : 0;
    const lines = text.length > 0 ? text.split(/\r\n|\r|\n/).length : 0;

    const safeReadWpm = wpm > 0 ? wpm : 200;
    const readSeconds = Math.ceil((words / safeReadWpm) * 60);
    const readMin = Math.floor(readSeconds / 60);
    const readSec = readSeconds % 60;
    const readingTimeStr =
      words === 0
        ? '0s'
        : readMin > 0
        ? `${readMin}m ${readSec}s`
        : `${readSec}s`;

    const safeSpeakWpm = speakWpm > 0 ? speakWpm : 140;
    const speakSeconds = Math.ceil((words / safeSpeakWpm) * 60);
    const speakMin = Math.floor(speakSeconds / 60);
    const speakSec = speakSeconds % 60;
    const speakingTimeStr =
      words === 0
        ? '0s'
        : speakMin > 0
        ? `${speakMin}m ${speakSec}s`
        : `${speakSec}s`;

    return {
      words,
      charsWithSpaces,
      charsWithoutSpaces,
      sentences,
      paragraphs,
      lines,
      readingTimeStr,
      speakingTimeStr,
    };
  }, [text, wpm, speakWpm]);

  const loadSample = () => {
    setText(
      `UtilBox runs 100% locally inside your web browser. Every text transformation, social media caption preview, and financial calculation happens instantaneously on your device without sending data to external servers.\n\nWhether you are drafting long-form technical documentation, optimizing article meta descriptions, or preparing a keynote speech, live word, character, reading time, and speaking time metrics help you hit exact editorial targets.`
    );
  };

  const summaryReport = `Words: ${stats.words} | Characters: ${stats.charsWithSpaces} (No spaces: ${stats.charsWithoutSpaces}) | Sentences: ${stats.sentences} | Paragraphs: ${stats.paragraphs} | Lines: ${stats.lines} | Reading Time: ${stats.readingTimeStr} | Speaking Time: ${stats.speakingTimeStr}`;

  return (
    <div>
      <WorkspaceToolbar
        onLoadSample={loadSample}
        onClear={() => setText('')}
        copyText={text ? `${summaryReport}\n\n${text}` : ''}
        copyLabel="Copy Text & Stats"
      />

      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3 mb-5">
        <div className="p-3.5 rounded-lg bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800">
          <div className="text-xs text-slate-500 dark:text-slate-400">Words</div>
          <div className="text-2xl font-bold text-slate-900 dark:text-white tabular-nums mt-0.5">
            {stats.words.toLocaleString()}
          </div>
        </div>
        <div className="p-3.5 rounded-lg bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800">
          <div className="text-xs text-slate-500 dark:text-slate-400">Characters</div>
          <div className="text-2xl font-bold text-slate-900 dark:text-white tabular-nums mt-0.5">
            {stats.charsWithSpaces.toLocaleString()}
          </div>
        </div>
        <div className="p-3.5 rounded-lg bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800">
          <div className="text-xs text-slate-500 dark:text-slate-400">No Spaces</div>
          <div className="text-2xl font-bold text-slate-900 dark:text-white tabular-nums mt-0.5">
            {stats.charsWithoutSpaces.toLocaleString()}
          </div>
        </div>
        <div className="p-3.5 rounded-lg bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800">
          <div className="text-xs text-slate-500 dark:text-slate-400">Sentences</div>
          <div className="text-2xl font-bold text-slate-900 dark:text-white tabular-nums mt-0.5">
            {stats.sentences.toLocaleString()}
          </div>
        </div>
        <div className="p-3.5 rounded-lg bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800">
          <div className="text-xs text-slate-500 dark:text-slate-400">Paragraphs / Lines</div>
          <div className="text-2xl font-bold text-slate-900 dark:text-white tabular-nums mt-0.5">
            {stats.paragraphs} <span className="text-sm font-normal text-slate-400">/ {stats.lines}</span>
          </div>
        </div>
        <div className="p-3.5 rounded-lg bg-blue-50/70 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900/60">
          <div className="text-xs text-blue-700 dark:text-blue-300">Reading Time</div>
          <div className="text-2xl font-bold text-blue-700 dark:text-blue-300 tabular-nums mt-0.5">
            {stats.readingTimeStr}
          </div>
        </div>
        <div className="p-3.5 rounded-lg bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/60">
          <div className="text-xs text-emerald-700 dark:text-emerald-300">Speaking Time</div>
          <div className="text-2xl font-bold text-emerald-700 dark:text-emerald-300 tabular-nums mt-0.5">
            {stats.speakingTimeStr}
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 mb-2">
        <label htmlFor="word-counter-input" className="text-xs font-semibold text-slate-700 dark:text-slate-300">
          Type or paste your text below
        </label>
        <div className="flex flex-wrap items-center gap-3 text-xs text-slate-600 dark:text-slate-400">
          <div className="flex items-center gap-1.5">
            <label htmlFor="wpm-speed">Reading speed:</label>
            <select
              id="wpm-speed"
              value={wpm}
              onChange={(e) => setWpm(Number(e.target.value))}
              className="px-2 py-1 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 text-xs tabular-nums"
            >
              <option value={150}>150 WPM (Careful)</option>
              <option value={200}>200 WPM (Average)</option>
              <option value={250}>250 WPM (Fast)</option>
              <option value={300}>300 WPM (Skimming)</option>
            </select>
          </div>
          <div className="flex items-center gap-1.5">
            <label htmlFor="speak-wpm-speed">Speaking speed:</label>
            <select
              id="speak-wpm-speed"
              value={speakWpm}
              onChange={(e) => setSpeakWpm(Number(e.target.value))}
              className="px-2 py-1 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 text-xs tabular-nums"
            >
              <option value={120}>120 WPM (Keynote)</option>
              <option value={140}>140 WPM (Conversational)</option>
              <option value={165}>165 WPM (Energetic)</option>
            </select>
          </div>
        </div>
      </div>

      <textarea
        id="word-counter-input"
        rows={10}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Paste or type your article, essay, caption, or code documentation here..."
        className="w-full p-4 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 text-sm leading-relaxed focus:outline-none focus:ring-2 focus:ring-blue-600"
      />
    </div>
  );
};

// 2. Remove Duplicate Lines Tool (/remove-duplicate-lines)
function normalizeUrlForDedup(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return '';
  try {
    const withProto = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
    const u = new URL(withProto);
    const host = u.hostname.toLowerCase().replace(/^www\./, '');
    const pathname = u.pathname.replace(/\/+$/, '') || '';
    const search = u.search;
    return `${host}${pathname}${search}`;
  } catch {
    return trimmed
      .toLowerCase()
      .replace(/^https?:\/\//, '')
      .replace(/^www\./, '')
      .replace(/\/+$/, '');
  }
}

export const RemoveDuplicateLinesTool: React.FC = () => {
  const [input, setInput] = useState('');
  const [caseSensitive, setCaseSensitive] = useState(false);
  const [trimLines, setTrimLines] = useState(true);
  const [removeEmpty, setRemoveEmpty] = useState(true);
  const [sortAz, setSortAz] = useState(false);
  const [keepPosition, setKeepPosition] = useState<'first' | 'last'>('first');
  const [onlyShowDuplicates, setOnlyShowDuplicates] = useState(false);
  const [urlDuplicateDetection, setUrlDuplicateDetection] = useState(false);
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      const content = typeof event.target?.result === 'string' ? event.target.result : '';
      setInput(content);
      setUploadedFileName(file.name);
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const result = useMemo(() => {
    if (!input) {
      return { output: '', originalCount: 0, uniqueCount: 0, removedCount: 0, duplicateItemsCount: 0 };
    }
    const rawLines = input.split(/\r\n|\r|\n/);

    const getKey = (line: string): string => {
      if (urlDuplicateDetection) {
        const normUrl = normalizeUrlForDedup(line);
        return caseSensitive ? normUrl : normUrl.toLowerCase();
      }
      return caseSensitive ? line : line.toLowerCase();
    };

    const prepared: Array<{ line: string; key: string; isEmpty: boolean }> = rawLines.map(
      (rawLine) => {
        const line = trimLines ? rawLine.trim() : rawLine;
        const isEmpty = line.length === 0;
        return {
          line,
          key: isEmpty ? '__EMPTY__' : getKey(line),
          isEmpty,
        };
      }
    );

    // Count frequencies of non-empty keys
    const counts = new Map<string, number>();
    let emptyRemoved = 0;

    for (const item of prepared) {
      if (item.isEmpty) {
        if (removeEmpty) emptyRemoved++;
        continue;
      }
      counts.set(item.key, (counts.get(item.key) || 0) + 1);
    }

    let outputLines: string[] = [];

    if (onlyShowDuplicates) {
      // Only output lines that appeared 2 or more times (once per duplicated key)
      const emitted = new Set<string>();
      const iterList = keepPosition === 'last' ? [...prepared].reverse() : prepared;
      const collected: string[] = [];
      for (const item of iterList) {
        if (item.isEmpty) continue;
        if ((counts.get(item.key) || 0) > 1 && !emitted.has(item.key)) {
          emitted.add(item.key);
          collected.push(item.line);
        }
      }
      outputLines = keepPosition === 'last' ? collected.reverse() : collected;
    } else if (keepPosition === 'first') {
      const seen = new Set<string>();
      for (const item of prepared) {
        if (item.isEmpty) {
          if (!removeEmpty) outputLines.push(item.line);
          continue;
        }
        if (!seen.has(item.key)) {
          seen.add(item.key);
          outputLines.push(item.line);
        }
      }
    } else {
      // Keep Last occurrence
      const seenFromEnd = new Set<string>();
      const reversedOut: string[] = [];
      for (let i = prepared.length - 1; i >= 0; i--) {
        const item = prepared[i];
        if (item.isEmpty) {
          if (!removeEmpty) reversedOut.push(item.line);
          continue;
        }
        if (!seenFromEnd.has(item.key)) {
          seenFromEnd.add(item.key);
          reversedOut.push(item.line);
        }
      }
      outputLines = reversedOut.reverse();
    }

    if (sortAz) {
      const collator = new Intl.Collator(undefined, { sensitivity: 'base', numeric: true });
      outputLines = [...outputLines].sort((a, b) => collator.compare(a, b));
    }

    const totalUniqueKeys = counts.size;
    const duplicateItemsCount = Array.from(counts.values()).filter((c) => c > 1).length;
    const removedCount = Math.max(0, rawLines.length - totalUniqueKeys);

    return {
      output: outputLines.join('\n'),
      originalCount: rawLines.length,
      uniqueCount: outputLines.length,
      removedCount: onlyShowDuplicates ? rawLines.length - outputLines.length : removedCount + (removeEmpty ? 0 : -emptyRemoved),
      duplicateItemsCount,
    };
  }, [
    input,
    caseSensitive,
    trimLines,
    removeEmpty,
    sortAz,
    keepPosition,
    onlyShowDuplicates,
    urlDuplicateDetection,
  ]);

  const loadSample = () => {
    setUploadedFileName(null);
    setInput(
      `https://utilbox.fsite.workers.dev/text-case-converter\nhttps://utilbox.fsite.workers.dev/text-case-converter/\nhttp://www.utilbox.fsite.workers.dev/TEXT-CASE-CONVERTER\napple@example.com\nbanana@example.com\nAPPLE@example.com\ncherry@example.com\nbanana@example.com`
    );
  };

  return (
    <div>
      <input
        ref={fileInputRef}
        type="file"
        accept=".txt,.csv,text/plain,text/csv"
        onChange={handleFileUpload}
        className="hidden"
      />
      <WorkspaceToolbar
        onLoadSample={loadSample}
        onClear={() => {
          setInput('');
          setUploadedFileName(null);
        }}
        copyText={result.output}
        copyLabel={onlyShowDuplicates ? 'Copy Duplicate Lines' : 'Copy Unique Lines'}
        extraActions={
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Upload className="w-3.5 h-3.5" />
            <span>{uploadedFileName ? `File: ${uploadedFileName}` : 'Upload .TXT / .CSV'}</span>
          </button>
        }
      />

      <div className="p-3.5 rounded-lg bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 mb-4 space-y-3 text-xs">
        <div className="flex flex-wrap items-center gap-4">
          <label className="inline-flex items-center gap-2 cursor-pointer text-slate-700 dark:text-slate-300">
            <input
              type="checkbox"
              checked={caseSensitive}
              onChange={(e) => setCaseSensitive(e.target.checked)}
              className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
            />
            <span>Case-sensitive</span>
          </label>
          <label className="inline-flex items-center gap-2 cursor-pointer text-slate-700 dark:text-slate-300">
            <input
              type="checkbox"
              checked={trimLines}
              onChange={(e) => setTrimLines(e.target.checked)}
              className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
            />
            <span>Trim whitespace</span>
          </label>
          <label className="inline-flex items-center gap-2 cursor-pointer text-slate-700 dark:text-slate-300">
            <input
              type="checkbox"
              checked={removeEmpty}
              onChange={(e) => setRemoveEmpty(e.target.checked)}
              className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
            />
            <span>Remove empty lines</span>
          </label>
          <label className="inline-flex items-center gap-2 cursor-pointer text-slate-700 dark:text-slate-300">
            <input
              type="checkbox"
              checked={sortAz}
              onChange={(e) => setSortAz(e.target.checked)}
              className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
            />
            <span>Sort A–Z</span>
          </label>
          <label className="inline-flex items-center gap-2 cursor-pointer text-slate-700 dark:text-slate-300">
            <input
              type="checkbox"
              checked={onlyShowDuplicates}
              onChange={(e) => setOnlyShowDuplicates(e.target.checked)}
              className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
            />
            <span className="font-medium text-blue-700 dark:text-blue-400">
              Only Show Duplicates
            </span>
          </label>
          <label className="inline-flex items-center gap-2 cursor-pointer text-slate-700 dark:text-slate-300">
            <input
              type="checkbox"
              checked={urlDuplicateDetection}
              onChange={(e) => setUrlDuplicateDetection(e.target.checked)}
              className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
            />
            <span className="font-medium">
              URL Duplicate Detection (normalize protocol, www &amp; trailing slash)
            </span>
          </label>
        </div>

        <div className="pt-2.5 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-slate-700 dark:text-slate-300">
              Occurrence Retention:
            </span>
            <div className="inline-flex p-0.5 rounded-md bg-slate-200/80 dark:bg-slate-800">
              <button
                type="button"
                onClick={() => setKeepPosition('first')}
                className={`px-2.5 py-1 rounded text-xs font-medium cursor-pointer transition-colors ${
                  keepPosition === 'first'
                    ? 'bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-2xs'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                Keep First
              </button>
              <button
                type="button"
                onClick={() => setKeepPosition('last')}
                className={`px-2.5 py-1 rounded text-xs font-medium cursor-pointer transition-colors ${
                  keepPosition === 'last'
                    ? 'bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-2xs'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                Keep Last
              </button>
            </div>
          </div>

          <div className="flex items-center gap-3 text-slate-600 dark:text-slate-400 tabular-nums">
            <span>
              Input Lines: <strong className="text-slate-900 dark:text-white">{result.originalCount}</strong>
            </span>
            <span>·</span>
            <span>
              {onlyShowDuplicates ? 'Duplicated Keys:' : 'Output Lines:'}{' '}
              <strong className="text-emerald-600 dark:text-emerald-400">{result.uniqueCount}</strong>
            </span>
            <span>·</span>
            <span>
              Removed: <strong className="text-amber-600 dark:text-amber-400">{Math.max(0, result.originalCount - result.uniqueCount)}</strong>
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
            Original List (Paste text or upload .TXT / .CSV)
          </label>
          <textarea
            rows={10}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Paste lines or URLs containing duplicates here..."
            className="w-full p-3.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
            {onlyShowDuplicates
              ? 'Extracted Duplicate Lines Only'
              : `Deduplicated Output (${keepPosition === 'first' ? 'Kept First' : 'Kept Last'}${sortAz ? ', Sorted A–Z' : ''})`}
          </label>
          <textarea
            rows={10}
            readOnly
            value={result.output}
            placeholder="Processed lines will appear here immediately..."
            className="w-full p-3.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 text-sm font-mono focus:outline-none"
          />
        </div>
      </div>
    </div>
  );
};

// 3. Remove Extra Spaces & Blank Lines (/remove-extra-spaces)
export const RemoveExtraSpacesTool: React.FC = () => {
  const [input, setInput] = useState('');
  const [collapseSpaces, setCollapseSpaces] = useState(true);
  const [trimEachLine, setTrimEachLine] = useState(true);
  const [blankLineMode, setBlankLineMode] = useState<'collapse' | 'removeAll' | 'keep'>('collapse');

  const result = useMemo(() => {
    if (!input) return { output: '', charsRemoved: 0 };
    let lines = input.split(/\r\n|\r|\n/);

    if (trimEachLine) {
      lines = lines.map((l) => l.trim());
    }
    if (collapseSpaces) {
      lines = lines.map((l) => l.replace(/[ \t]+/g, ' '));
    }

    let joined = lines.join('\n');
    if (blankLineMode === 'removeAll') {
      joined = lines.filter((l) => l.trim().length > 0).join('\n');
    } else if (blankLineMode === 'collapse') {
      joined = joined.replace(/\n{3,}/g, '\n\n').trim();
    }

    return {
      output: joined,
      charsRemoved: Math.max(0, input.length - joined.length),
    };
  }, [input, collapseSpaces, trimEachLine, blankLineMode]);

  const loadSample = () => {
    setInput(
      `   This   paragraph   has   way   too   many     spaces   between   words.   \n\n\n\n   And   four   empty   blank   lines   separating   it   from   this   second   line!   `
    );
  };

  return (
    <div>
      <WorkspaceToolbar
        onLoadSample={loadSample}
        onClear={() => setInput('')}
        copyText={result.output}
        copyLabel="Copy Cleaned Text"
      />

      <div className="flex flex-wrap items-center gap-4 mb-4 p-3 rounded-lg bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 text-xs">
        <label className="inline-flex items-center gap-2 cursor-pointer text-slate-700 dark:text-slate-300">
          <input
            type="checkbox"
            checked={collapseSpaces}
            onChange={(e) => setCollapseSpaces(e.target.checked)}
          />
          <span>Collapse multiple spaces to single space</span>
        </label>
        <label className="inline-flex items-center gap-2 cursor-pointer text-slate-700 dark:text-slate-300">
          <input
            type="checkbox"
            checked={trimEachLine}
            onChange={(e) => setTrimEachLine(e.target.checked)}
          />
          <span>Trim leading/trailing spaces per line</span>
        </label>
        <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
          <span>Blank lines:</span>
          <select
            value={blankLineMode}
            onChange={(e) => setBlankLineMode(e.target.value as 'collapse' | 'removeAll' | 'keep')}
            className="px-2 py-1 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900"
          >
            <option value="collapse">Collapse to max 1 blank line</option>
            <option value="removeAll">Remove all blank lines</option>
            <option value="keep">Keep original blank lines</option>
          </select>
        </div>
        <div className="ml-auto text-slate-600 dark:text-slate-400 tabular-nums">
          Characters removed: <strong className="text-slate-900 dark:text-white">{result.charsRemoved}</strong>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
            Messy Input Text
          </label>
          <textarea
            rows={9}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Paste text with extra spaces, tabs, or blank lines..."
            className="w-full p-3.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
            Cleaned Output
          </label>
          <textarea
            rows={9}
            readOnly
            value={result.output}
            placeholder="Cleaned text will appear here..."
            className="w-full p-3.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 text-sm focus:outline-none"
          />
        </div>
      </div>
    </div>
  );
};

// 4. Text Case Converter (/text-case-converter)
type CaseMode =
  | 'UPPERCASE'
  | 'lowercase'
  | 'Title Case'
  | 'Sentence case'
  | 'camelCase'
  | 'PascalCase'
  | 'snake_case'
  | 'CONSTANT_CASE'
  | 'kebab-case'
  | 'InVeRsE CaSe'
  | 'Alternating Case';

const SMALL_WORDS = new Set([
  'a', 'an', 'and', 'as', 'at', 'but', 'by', 'for', 'in', 'nor', 'of', 'on', 'or', 'so', 'the', 'to', 'up', 'yet',
]);

function splitIntoWords(line: string): string[] {
  return line
    .trim()
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .replace(/([A-Z]+)([A-Z][a-z])/g, '$1 $2')
    .replace(/[^a-zA-Z0-9\s_-]/g, ' ')
    .split(/[\s_-]+/)
    .filter(Boolean);
}

const CASE_EXPLANATIONS: Record<CaseMode, string> = {
  UPPERCASE: 'Converts every letter to capital letters (A–Z). Ideal for acronyms, table headers, and warning banners.',
  lowercase: 'Converts every character to lowercase letters (a–z). Useful for normalizing email addresses or tags.',
  'Title Case': 'Capitalizes principal words while keeping minor articles, conjunctions, and prepositions (of, in, the, and) lowercase unless first or last.',
  'Sentence case': 'Capitalizes only the first letter of each sentence (following a period, question mark, or exclamation point) and lowercases the rest.',
  camelCase: 'Removes spaces and capitalizes the first letter of every word except the first word (e.g., userAccountStatus). Standard for JavaScript/TypeScript variables.',
  PascalCase: 'Removes spaces and capitalizes the first letter of every word including the first word (e.g., UserAccountStatus). Standard for React components and TypeScript classes.',
  snake_case: 'Lowercases all words and joins them with underscores (e.g., user_account_status). Standard for Python, SQL columns, and JSON keys.',
  CONSTANT_CASE: 'Uppercases all words and joins them with underscores (e.g., USER_ACCOUNT_STATUS). Standard for environment variables and compile-time constants.',
  'kebab-case': 'Lowercases all words and joins them with hyphens (e.g., user-account-status). Standard for CSS classes and SEO URL paths.',
  'InVeRsE CaSe': 'Flips the existing casing of every character: uppercase letters become lowercase, and lowercase letters become uppercase.',
  'Alternating Case': 'Alternates letter casing starting with lowercase then uppercase across alphabetic characters (e.g., aLtErNaTiNg cAsE).',
};

export const TextCaseConverterTool: React.FC = () => {
  const [input, setInput] = useState('');
  const [mode, setMode] = useState<CaseMode>('Title Case');

  const converted = useMemo(() => {
    if (!input) return '';
    switch (mode) {
      case 'UPPERCASE':
        return input.toUpperCase();
      case 'lowercase':
        return input.toLowerCase();
      case 'Title Case':
        return input
          .toLowerCase()
          .split(/\r\n|\r|\n/)
          .map((line) => {
            const words = line.split(/\s+/);
            return words
              .map((word, idx) => {
                if (!word) return word;
                if (idx > 0 && idx < words.length - 1 && SMALL_WORDS.has(word)) {
                  return word;
                }
                return word.charAt(0).toUpperCase() + word.slice(1);
              })
              .join(' ');
          })
          .join('\n');
      case 'Sentence case':
        return input
          .toLowerCase()
          .replace(/(^\s*[a-z]|[.!?]\s+[a-z])/gm, (match) => match.toUpperCase());
      case 'camelCase':
        return input
          .split(/\r\n|\r|\n/)
          .map((line) => {
            const words = splitIntoWords(line);
            return words
              .map((w, i) =>
                i === 0
                  ? w.toLowerCase()
                  : w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()
              )
              .join('');
          })
          .join('\n');
      case 'PascalCase':
        return input
          .split(/\r\n|\r|\n/)
          .map((line) => {
            const words = splitIntoWords(line);
            return words
              .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
              .join('');
          })
          .join('\n');
      case 'snake_case':
        return input
          .split(/\r\n|\r|\n/)
          .map((line) => splitIntoWords(line).map((w) => w.toLowerCase()).join('_'))
          .join('\n');
      case 'CONSTANT_CASE':
        return input
          .split(/\r\n|\r|\n/)
          .map((line) => splitIntoWords(line).map((w) => w.toUpperCase()).join('_'))
          .join('\n');
      case 'kebab-case':
        return input
          .split(/\r\n|\r|\n/)
          .map((line) => splitIntoWords(line).map((w) => w.toLowerCase()).join('-'))
          .join('\n');
      case 'InVeRsE CaSe':
        return Array.from(input)
          .map((ch) => {
            const upper = ch.toUpperCase();
            const lower = ch.toLowerCase();
            if (ch === upper && ch !== lower) return lower;
            if (ch === lower && ch !== upper) return upper;
            return ch;
          })
          .join('');
      case 'Alternating Case': {
        let letterIdx = 0;
        return Array.from(input)
          .map((ch) => {
            if (/[a-zA-Z]/.test(ch)) {
              const res = letterIdx % 2 === 0 ? ch.toLowerCase() : ch.toUpperCase();
              letterIdx++;
              return res;
            }
            return ch;
          })
          .join('');
      }
      default:
        return input;
    }
  }, [input, mode]);

  const modes: CaseMode[] = [
    'UPPERCASE',
    'lowercase',
    'Title Case',
    'Sentence case',
    'camelCase',
    'PascalCase',
    'snake_case',
    'CONSTANT_CASE',
    'kebab-case',
    'InVeRsE CaSe',
    'Alternating Case',
  ];

  return (
    <div>
      <WorkspaceToolbar
        onLoadSample={() =>
          setInput(
            'How to build fast client side micro tools in modern TypeScript.\nmax retry count and api timeout configuration'
          )
        }
        onClear={() => setInput('')}
        copyText={converted}
        copyLabel={`Copy ${mode}`}
      />

      <div className="flex flex-wrap items-center gap-1.5 mb-3 p-1.5 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
        {modes.map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => setMode(m)}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              mode === m
                ? 'bg-white dark:bg-slate-800 text-blue-600 dark:text-blue-400 shadow-xs font-semibold'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            {m}
          </button>
        ))}
      </div>

      <div className="mb-4 px-3.5 py-2.5 rounded-lg bg-blue-50/70 dark:bg-blue-950/30 border border-blue-200/80 dark:border-blue-900/50 text-xs text-slate-700 dark:text-slate-300">
        <strong className="text-blue-700 dark:text-blue-300">{mode}:</strong>{' '}
        {CASE_EXPLANATIONS[mode]}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
            Source Text
          </label>
          <textarea
            rows={8}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Enter or paste text, headings, or variable identifiers to convert case..."
            className="w-full p-3.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
            Converted Output ({mode})
          </label>
          <textarea
            rows={8}
            readOnly
            value={converted}
            placeholder="Converted text appears here..."
            className="w-full p-3.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 text-sm font-mono focus:outline-none"
          />
        </div>
      </div>
    </div>
  );
};

// 5. Text Difference Checker (/text-diff-checker)
export const TextDiffCheckerTool: React.FC = () => {
  const [original, setOriginal] = useState('');
  const [modified, setModified] = useState('');
  const [ignoreWhitespace, setIgnoreWhitespace] = useState(false);

  const diffResult = useMemo(() => {
    const origLines = original ? original.split(/\r\n|\r|\n/) : [];
    const modLines = modified ? modified.split(/\r\n|\r|\n/) : [];
    const maxLen = Math.max(origLines.length, modLines.length);

    const rows: Array<{
      lineNumber: number;
      status: 'same' | 'added' | 'removed' | 'changed';
      left: string;
      right: string;
    }> = [];

    let added = 0;
    let removed = 0;
    let changed = 0;
    let unchanged = 0;

    for (let i = 0; i < maxLen; i++) {
      const l = origLines[i];
      const r = modLines[i];
      const normL = l !== undefined ? (ignoreWhitespace ? l.trim() : l) : undefined;
      const normR = r !== undefined ? (ignoreWhitespace ? r.trim() : r) : undefined;

      if (normL === normR && l !== undefined && r !== undefined) {
        rows.push({ lineNumber: i + 1, status: 'same', left: l, right: r });
        unchanged++;
      } else if (l === undefined && r !== undefined) {
        rows.push({ lineNumber: i + 1, status: 'added', left: '', right: r });
        added++;
      } else if (l !== undefined && r === undefined) {
        rows.push({ lineNumber: i + 1, status: 'removed', left: l, right: '' });
        removed++;
      } else {
        rows.push({
          lineNumber: i + 1,
          status: 'changed',
          left: l || '',
          right: r || '',
        });
        changed++;
      }
    }

    const summaryText = rows
      .map((row) => {
        if (row.status === 'same') return `  ${row.right}`;
        if (row.status === 'added') return `+ ${row.right}`;
        if (row.status === 'removed') return `- ${row.left}`;
        return `- ${row.left}\n+ ${row.right}`;
      })
      .join('\n');

    return { rows, added, removed, changed, unchanged, summaryText };
  }, [original, modified, ignoreWhitespace]);

  const loadSample = () => {
    setOriginal(
      `const API_TIMEOUT = 5000;\nconst MAX_RETRIES = 3;\nconst ENABLE_CACHE = false;\nexport function initService() {\n  console.log("Starting v1");\n}`
    );
    setModified(
      `const API_TIMEOUT = 3000;\nconst MAX_RETRIES = 3;\nconst ENABLE_CACHE = true;\nexport function initService() {\n  console.log("Starting v2");\n}\nexport const READY = true;`
    );
  };

  return (
    <div>
      <WorkspaceToolbar
        onLoadSample={loadSample}
        onClear={() => {
          setOriginal('');
          setModified('');
        }}
        copyText={original || modified ? diffResult.summaryText : ''}
        copyLabel="Copy Unified Diff"
      />

      <div className="flex flex-wrap items-center justify-between gap-4 mb-4 p-3 rounded-lg bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 text-xs">
        <label className="inline-flex items-center gap-2 cursor-pointer text-slate-700 dark:text-slate-300">
          <input
            type="checkbox"
            checked={ignoreWhitespace}
            onChange={(e) => setIgnoreWhitespace(e.target.checked)}
          />
          <span>Ignore leading/trailing whitespace differences</span>
        </label>
        <div className="flex items-center gap-3 tabular-nums">
          <span className="text-emerald-700 dark:text-emerald-400 font-medium">
            +{diffResult.added} Added
          </span>
          <span>·</span>
          <span className="text-rose-700 dark:text-rose-400 font-medium">
            -{diffResult.removed} Removed
          </span>
          <span>·</span>
          <span className="text-amber-700 dark:text-amber-400 font-medium">
            ~{diffResult.changed} Modified
          </span>
          <span>·</span>
          <span className="text-slate-600 dark:text-slate-400">
            {diffResult.unchanged} Unchanged
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-5">
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
            Original Text (A)
          </label>
          <textarea
            rows={7}
            value={original}
            onChange={(e) => setOriginal(e.target.value)}
            placeholder="Paste original version here..."
            className="w-full p-3.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
            Modified Text (B)
          </label>
          <textarea
            rows={7}
            value={modified}
            onChange={(e) => setModified(e.target.value)}
            placeholder="Paste updated version here..."
            className="w-full p-3.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
        </div>
      </div>

      {diffResult.rows.length > 0 && (
        <div className="rounded-lg border border-slate-200 dark:border-slate-800 overflow-hidden">
          <div className="px-4 py-2.5 bg-slate-100 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-300">
            Line-by-Line Comparison Output
          </div>
          <div className="divide-y divide-slate-200 dark:divide-slate-800/80 text-xs font-mono max-h-96 overflow-y-auto">
            {diffResult.rows.map((row) => (
              <div
                key={row.lineNumber}
                className={`grid grid-cols-1 md:grid-cols-2 ${
                  row.status === 'changed'
                    ? 'bg-amber-50/70 dark:bg-amber-950/25'
                    : row.status === 'added'
                    ? 'bg-emerald-50/70 dark:bg-emerald-950/25'
                    : row.status === 'removed'
                    ? 'bg-rose-50/70 dark:bg-rose-950/25'
                    : 'bg-white dark:bg-slate-950'
                }`}
              >
                <div className="flex items-start gap-2.5 p-2.5 border-b md:border-b-0 md:border-r border-slate-200 dark:border-slate-800/70">
                  <span className="text-slate-400 select-none w-6 text-right tabular-nums shrink-0">
                    {row.lineNumber}
                  </span>
                  <span
                    className={`w-4 font-bold shrink-0 ${
                      row.status === 'removed' || row.status === 'changed'
                        ? 'text-rose-600 dark:text-rose-400'
                        : 'text-slate-400'
                    }`}
                  >
                    {row.status === 'removed' || row.status === 'changed' ? '-' : ' '}
                  </span>
                  <span className="break-all whitespace-pre-wrap text-slate-800 dark:text-slate-200">
                    {row.left}
                  </span>
                </div>
                <div className="flex items-start gap-2.5 p-2.5">
                  <span className="text-slate-400 select-none w-6 text-right tabular-nums shrink-0">
                    {row.lineNumber}
                  </span>
                  <span
                    className={`w-4 font-bold shrink-0 ${
                      row.status === 'added' || row.status === 'changed'
                        ? 'text-emerald-600 dark:text-emerald-400'
                        : 'text-slate-400'
                    }`}
                  >
                    {row.status === 'added' || row.status === 'changed' ? '+' : ' '}
                  </span>
                  <span className="break-all whitespace-pre-wrap text-slate-800 dark:text-slate-200">
                    {row.right}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

// 6. SEO URL Slug Generator (/url-slug-generator)
const STOP_WORDS = new Set([
  'a', 'an', 'the', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for', 'with', 'by', 'of', 'is', 'are', 'was', 'were', 'how', 'into', 'from', 'that', 'this'
]);

export const UrlSlugGeneratorTool: React.FC = () => {
  const [input, setInput] = useState('');
  const [removeStopWords, setRemoveStopWords] = useState(false);
  const [removeNumbers, setRemoveNumbers] = useState(false);
  const [maxLength, setMaxLength] = useState(80);

  const slugs = useMemo(() => {
    if (!input.trim()) return '';
    return input
      .split(/\r\n|\r|\n/)
      .map((line) => {
        if (!line.trim()) return '';
        let processed = line
          .normalize('NFD')
          .replace(/[\u0300-\u036f]/g, '')
          .toLowerCase();

        if (removeNumbers) {
          processed = processed.replace(/[0-9]+/g, '');
        }

        let words = processed
          .replace(/[^a-z0-9\s-]/g, ' ')
          .split(/[\s-]+/)
          .filter(Boolean);

        if (removeStopWords) {
          const filtered = words.filter((w) => !STOP_WORDS.has(w));
          if (filtered.length > 0) words = filtered;
        }

        let slug = words.join('-');
        if (maxLength > 10 && slug.length > maxLength) {
          slug = slug.slice(0, maxLength).replace(/-+[^-]*$/, '');
        }
        return slug;
      })
      .filter(Boolean)
      .join('\n');
  }, [input, removeStopWords, removeNumbers, maxLength]);

  return (
    <div>
      <WorkspaceToolbar
        onLoadSample={() =>
          setInput(
            `10 Proven Ways to Improve Core Web Vitals & SEO in 2026!\nHow to Calculate GST Inclusive & Exclusive Prices Instantly`
          )
        }
        onClear={() => setInput('')}
        copyText={slugs}
        copyLabel="Copy Slug(s)"
      />

      <div className="flex flex-wrap items-center gap-5 mb-4 p-3 rounded-lg bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 text-xs">
        <label className="inline-flex items-center gap-2 cursor-pointer text-slate-700 dark:text-slate-300">
          <input
            type="checkbox"
            checked={removeStopWords}
            onChange={(e) => setRemoveStopWords(e.target.checked)}
          />
          <span>Strip SEO stop words (a, the, in, of, how...)</span>
        </label>
        <label className="inline-flex items-center gap-2 cursor-pointer text-slate-700 dark:text-slate-300">
          <input
            type="checkbox"
            checked={removeNumbers}
            onChange={(e) => setRemoveNumbers(e.target.checked)}
          />
          <span>Remove numbers</span>
        </label>
        <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300 ml-auto">
          <label htmlFor="slug-max-len">Max length:</label>
          <input
            id="slug-max-len"
            type="number"
            min={15}
            max={200}
            value={maxLength}
            onChange={(e) => setMaxLength(Number(e.target.value) || 80)}
            className="w-20 px-2 py-1 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 tabular-nums"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
            Article Title or Heading (Supports bulk lines)
          </label>
          <textarea
            rows={6}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Enter one or more blog titles or product names..."
            className="w-full p-3.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
            Clean SEO URL Slug Output
          </label>
          <textarea
            rows={6}
            readOnly
            value={slugs}
            placeholder="clean-seo-url-slug-appears-here"
            className="w-full p-3.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-blue-700 dark:text-blue-400 text-sm font-mono focus:outline-none"
          />
        </div>
      </div>
    </div>
  );
};

// 7. Find and Replace Text Online (/find-and-replace-text)
export const FindAndReplaceTextTool: React.FC = () => {
  const [text, setText] = useState('');
  const [findStr, setFindStr] = useState('');
  const [replaceStr, setReplaceStr] = useState('');
  const [caseSensitive, setCaseSensitive] = useState(false);
  const [wholeWord, setWholeWord] = useState(false);
  const [useRegex, setUseRegex] = useState(false);

  const result = useMemo(() => {
    if (!text || !findStr) {
      return { output: text, matches: 0, error: null };
    }
    try {
      const escaped = useRegex
        ? findStr
        : findStr.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const pattern = wholeWord ? `\\b(?:${escaped})\\b` : escaped;
      const flags = caseSensitive ? 'g' : 'gi';
      const regex = new RegExp(pattern, flags);

      const matchesArr = text.match(regex);
      const matches = matchesArr ? matchesArr.length : 0;
      const output = text.replace(regex, replaceStr);
      return { output, matches, error: null };
    } catch (err) {
      return {
        output: text,
        matches: 0,
        error: err instanceof Error ? err.message : 'Invalid regular expression',
      };
    }
  }, [text, findStr, replaceStr, caseSensitive, wholeWord, useRegex]);

  const loadSample = () => {
    setText(
      `Project Status Report (2025):\nAll 2025 milestones for Client Alpha are complete. Please archive the 2025 roadmap and prepare the new budget.`
    );
    setFindStr('2025');
    setReplaceStr('2026');
  };

  return (
    <div>
      <WorkspaceToolbar
        onLoadSample={loadSample}
        onClear={() => {
          setText('');
          setFindStr('');
          setReplaceStr('');
        }}
        copyText={result.output}
        copyLabel="Copy Updated Text"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
            Find What
          </label>
          <input
            type="text"
            value={findStr}
            onChange={(e) => setFindStr(e.target.value)}
            placeholder="Word, phrase, or regex pattern..."
            className="w-full px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm font-mono"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
            Replace With
          </label>
          <input
            type="text"
            value={replaceStr}
            onChange={(e) => setReplaceStr(e.target.value)}
            placeholder="Replacement string (leave empty to delete matches)..."
            className="w-full px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm font-mono"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-5 mb-4 p-3 rounded-lg bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 text-xs">
        <label className="inline-flex items-center gap-2 cursor-pointer text-slate-700 dark:text-slate-300">
          <input
            type="checkbox"
            checked={caseSensitive}
            onChange={(e) => setCaseSensitive(e.target.checked)}
          />
          <span>Case-sensitive</span>
        </label>
        <label className="inline-flex items-center gap-2 cursor-pointer text-slate-700 dark:text-slate-300">
          <input
            type="checkbox"
            checked={wholeWord}
            onChange={(e) => setWholeWord(e.target.checked)}
          />
          <span>Match whole words only</span>
        </label>
        <label className="inline-flex items-center gap-2 cursor-pointer text-slate-700 dark:text-slate-300">
          <input
            type="checkbox"
            checked={useRegex}
            onChange={(e) => setUseRegex(e.target.checked)}
          />
          <span>Regular Expression (Regex)</span>
        </label>
        <div className="ml-auto tabular-nums">
          {result.error ? (
            <span className="text-rose-600 dark:text-rose-400 font-medium">
              Regex Error: {result.error}
            </span>
          ) : (
            <span className="text-slate-600 dark:text-slate-400">
              Replacements made:{' '}
              <strong className="text-blue-600 dark:text-blue-400">
                {result.matches}
              </strong>
            </span>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
            Source Text
          </label>
          <textarea
            rows={8}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Paste text to search and replace..."
            className="w-full p-3.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
            Resulting Text
          </label>
          <textarea
            rows={8}
            readOnly
            value={result.output}
            placeholder="Result with replacements applied..."
            className="w-full p-3.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 text-sm focus:outline-none"
          />
        </div>
      </div>
    </div>
  );
};

// 8. Alphabetical Line Sorter (/alphabetical-line-sorter)
type SortOrder = 'az' | 'za' | 'numeric' | 'shortToLong' | 'longToShort' | 'reverse';

export const AlphabeticalLineSorterTool: React.FC = () => {
  const [input, setInput] = useState('');
  const [sortOrder, setSortOrder] = useState<SortOrder>('az');
  const [deduplicate, setDeduplicate] = useState(false);
  const [ignoreEmpty, setIgnoreEmpty] = useState(true);

  const sortedOutput = useMemo(() => {
    if (!input) return '';
    let lines = input.split(/\r\n|\r|\n/);
    if (ignoreEmpty) {
      lines = lines.filter((l) => l.trim().length > 0);
    }
    if (deduplicate) {
      lines = Array.from(new Set(lines));
    }

    const copy = [...lines];
    const collator = new Intl.Collator(undefined, {
      numeric: sortOrder === 'numeric',
      sensitivity: 'base',
    });

    switch (sortOrder) {
      case 'az':
      case 'numeric':
        copy.sort((a, b) => collator.compare(a.trim(), b.trim()));
        break;
      case 'za':
        copy.sort((a, b) => collator.compare(b.trim(), a.trim()));
        break;
      case 'shortToLong':
        copy.sort((a, b) => a.length - b.length || collator.compare(a, b));
        break;
      case 'longToShort':
        copy.sort((a, b) => b.length - a.length || collator.compare(a, b));
        break;
      case 'reverse':
        copy.reverse();
        break;
    }

    return copy.join('\n');
  }, [input, sortOrder, deduplicate, ignoreEmpty]);

  return (
    <div>
      <WorkspaceToolbar
        onLoadSample={() =>
          setInput(
            `Task 10: Deploy Cloudflare Worker\nTask 2: Configure SEO Sitemap\nTask 1: Build Micro-Tool Registry\nTask 25: Verify Tabular Numerals\nTask 3: Add Schema Markup`
          )
        }
        onClear={() => setInput('')}
        copyText={sortedOutput}
        copyLabel="Copy Sorted Lines"
      />

      <div className="flex flex-wrap items-center gap-4 mb-4 p-3 rounded-lg bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 text-xs">
        <div className="flex items-center gap-2">
          <span className="font-medium text-slate-700 dark:text-slate-300">Sort Mode:</span>
          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value as SortOrder)}
            className="px-2.5 py-1.5 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900"
          >
            <option value="az">Alphabetical (A → Z)</option>
            <option value="za">Reverse Alphabetical (Z → A)</option>
            <option value="numeric">Natural Numeric (1, 2, 10, 25)</option>
            <option value="shortToLong">Line Length (Shortest → Longest)</option>
            <option value="longToShort">Line Length (Longest → Shortest)</option>
            <option value="reverse">Flip Current Line Order</option>
          </select>
        </div>

        <label className="inline-flex items-center gap-2 cursor-pointer text-slate-700 dark:text-slate-300">
          <input
            type="checkbox"
            checked={deduplicate}
            onChange={(e) => setDeduplicate(e.target.checked)}
          />
          <span>Remove duplicate lines</span>
        </label>
        <label className="inline-flex items-center gap-2 cursor-pointer text-slate-700 dark:text-slate-300">
          <input
            type="checkbox"
            checked={ignoreEmpty}
            onChange={(e) => setIgnoreEmpty(e.target.checked)}
          />
          <span>Remove empty lines</span>
        </label>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
            Unsorted Lines
          </label>
          <textarea
            rows={9}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Paste list of items, names, or tasks..."
            className="w-full p-3.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
            Sorted Output
          </label>
          <textarea
            rows={9}
            readOnly
            value={sortedOutput}
            placeholder="Sorted lines will appear here..."
            className="w-full p-3.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 text-sm font-mono focus:outline-none"
          />
        </div>
      </div>
    </div>
  );
};

// 9. Add Prefix & Suffix to Lines (/add-prefix-suffix-lines)
export const AddPrefixSuffixLinesTool: React.FC = () => {
  const [input, setInput] = useState('');
  const [prefix, setPrefix] = useState('- ');
  const [suffix, setSuffix] = useState('');
  const [skipEmpty, setSkipEmpty] = useState(true);
  const [addNumbering, setAddNumbering] = useState(false);

  const output = useMemo(() => {
    if (!input) return '';
    const lines = input.split(/\r\n|\r|\n/);
    let counter = 1;
    return lines
      .map((line) => {
        if (skipEmpty && line.trim().length === 0) return line;
        const numPrefix = addNumbering ? `${counter++}. ` : '';
        return `${numPrefix}${prefix}${line}${suffix}`;
      })
      .join('\n');
  }, [input, prefix, suffix, skipEmpty, addNumbering]);

  const loadSample = () => {
    setInput(`word-character-counter\nremove-duplicate-lines\ntext-case-converter\nurl-slug-generator`);
    setPrefix('https://utilbox.fsite.workers.dev/');
    setSuffix('');
    setAddNumbering(false);
  };

  return (
    <div>
      <WorkspaceToolbar
        onLoadSample={loadSample}
        onClear={() => {
          setInput('');
          setPrefix('');
          setSuffix('');
        }}
        copyText={output}
        copyLabel="Copy Wrapped Lines"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
            Prefix (Prepended to start of each line)
          </label>
          <input
            type="text"
            value={prefix}
            onChange={(e) => setPrefix(e.target.value)}
            placeholder="e.g. - , <li>, https://..."
            className="w-full px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm font-mono"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
            Suffix (Appended to end of each line)
          </label>
          <input
            type="text"
            value={suffix}
            onChange={(e) => setSuffix(e.target.value)}
            placeholder="e.g. ;, </li>, ,"
            className="w-full px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm font-mono"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-5 mb-4 p-3 rounded-lg bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 text-xs">
        <label className="inline-flex items-center gap-2 cursor-pointer text-slate-700 dark:text-slate-300">
          <input
            type="checkbox"
            checked={skipEmpty}
            onChange={(e) => setSkipEmpty(e.target.checked)}
          />
          <span>Skip empty lines</span>
        </label>
        <label className="inline-flex items-center gap-2 cursor-pointer text-slate-700 dark:text-slate-300">
          <input
            type="checkbox"
            checked={addNumbering}
            onChange={(e) => setAddNumbering(e.target.checked)}
          />
          <span>Include sequential line number (1., 2., 3...)</span>
        </label>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
            Input Lines
          </label>
          <textarea
            rows={8}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Enter lines to wrap with prefix/suffix..."
            className="w-full p-3.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
            Formatted Output
          </label>
          <textarea
            rows={8}
            readOnly
            value={output}
            placeholder="Lines with prefix and suffix will appear here..."
            className="w-full p-3.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 text-sm font-mono focus:outline-none"
          />
        </div>
      </div>
    </div>
  );
};

// 10. Special Characters & Emoji Remover (/remove-special-characters)
export const RemoveSpecialCharactersTool: React.FC = () => {
  const [input, setInput] = useState('');
  const [removeEmojis, setRemoveEmojis] = useState(true);
  const [removePunctuation, setRemovePunctuation] = useState(false);
  const [nonAsciiOnly, setNonAsciiOnly] = useState(false);
  const [keepChars, setKeepChars] = useState('.,?!-@_');

  const result = useMemo(() => {
    if (!input) return { output: '', removed: 0 };
    let text = input;

    if (removeEmojis) {
      text = text.replace(
        /[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F700}-\u{1F77F}\u{1F780}-\u{1F7FF}\u{1F800}-\u{1F8FF}\u{1F900}-\u{1F9FF}\u{1FA00}-\u{1FA6F}\u{1FA70}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}\u{FE0F}]/gu,
        ''
      );
    }

    if (nonAsciiOnly) {
      text = text.replace(/[^\x00-\x7F]/g, '');
    }

    if (removePunctuation) {
      const escapedKeep = keepChars.replace(/[-/\\^$*+?.()|[\]{}]/g, '\\$&');
      const regex = new RegExp(`[^a-zA-Z0-9\\s${escapedKeep}]`, 'g');
      text = text.replace(regex, '');
    } else {
      const escapedKeep = keepChars.replace(/[-/\\^$*+?.()|[\]{}]/g, '\\$&');
      const regex = new RegExp(`[^a-zA-Z0-9\\s.,?!'"():;${escapedKeep}]`, 'g');
      text = text.replace(regex, '');
    }

    return {
      output: text,
      removed: Math.max(0, input.length - text.length),
    };
  }, [input, removeEmojis, removePunctuation, nonAsciiOnly, keepChars]);

  return (
    <div>
      <WorkspaceToolbar
        onLoadSample={() =>
          setInput(
            `🚀 Big Launch Alert!! 🎉 Get 50% OFF on Plan #Pro_2026 (Valid until Dec 31st) — contact support@utilbox.dev ✨🔥`
          )
        }
        onClear={() => setInput('')}
        copyText={result.output}
        copyLabel="Copy Sanitized Text"
      />

      <div className="flex flex-wrap items-center gap-4 mb-4 p-3 rounded-lg bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 text-xs">
        <label className="inline-flex items-center gap-2 cursor-pointer text-slate-700 dark:text-slate-300">
          <input
            type="checkbox"
            checked={removeEmojis}
            onChange={(e) => setRemoveEmojis(e.target.checked)}
          />
          <span>Strip Emojis &amp; Pictographs</span>
        </label>
        <label className="inline-flex items-center gap-2 cursor-pointer text-slate-700 dark:text-slate-300">
          <input
            type="checkbox"
            checked={removePunctuation}
            onChange={(e) => setRemovePunctuation(e.target.checked)}
          />
          <span>Strip All Punctuation (except allowed list)</span>
        </label>
        <label className="inline-flex items-center gap-2 cursor-pointer text-slate-700 dark:text-slate-300">
          <input
            type="checkbox"
            checked={nonAsciiOnly}
            onChange={(e) => setNonAsciiOnly(e.target.checked)}
          />
          <span>Strip Non-ASCII characters</span>
        </label>
        <div className="flex items-center gap-2 ml-auto">
          <label htmlFor="keep-chars" className="text-slate-700 dark:text-slate-300">
            Keep symbols:
          </label>
          <input
            id="keep-chars"
            type="text"
            value={keepChars}
            onChange={(e) => setKeepChars(e.target.value)}
            className="w-24 px-2 py-1 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
            Input Text with Emojis / Symbols
          </label>
          <textarea
            rows={7}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Paste text containing emojis, special symbols, or noisy characters..."
            className="w-full p-3.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
        </div>
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
              Clean Text Output
            </label>
            <span className="text-xs text-slate-500 tabular-nums">
              Removed: {result.removed} chars
            </span>
          </div>
          <textarea
            rows={7}
            readOnly
            value={result.output}
            placeholder="Sanitized text appears here..."
            className="w-full p-3.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 text-sm focus:outline-none"
          />
        </div>
      </div>
    </div>
  );
};

// 11. Reverse Text Generator (/reverse-text)
export const ReverseTextTool: React.FC = () => {
  const [input, setInput] = useState('');
  const [mode, setMode] = useState<'allChars' | 'wordOrder' | 'eachLineChars' | 'eachWordChars'>('allChars');

  const output = useMemo(() => {
    if (!input) return '';
    switch (mode) {
      case 'allChars':
        return Array.from(input).reverse().join('');
      case 'wordOrder':
        return input
          .split(/\r\n|\r|\n/)
          .map((line) => line.trim().split(/\s+/).reverse().join(' '))
          .join('\n');
      case 'eachLineChars':
        return input
          .split(/\r\n|\r|\n/)
          .map((line) => Array.from(line).reverse().join(''))
          .join('\n');
      case 'eachWordChars':
        return input
          .split(/\r\n|\r|\n/)
          .map((line) =>
            line
              .split(/(\s+)/)
              .map((token) => (/\s+/.test(token) ? token : Array.from(token).reverse().join('')))
              .join('')
          )
          .join('\n');
      default:
        return input;
    }
  }, [input, mode]);

  return (
    <div>
      <WorkspaceToolbar
        onLoadSample={() =>
          setInput('UtilBox runs 50 client-side browser tools instantly.\nZero server uploads required.')
        }
        onClear={() => setInput('')}
        copyText={output}
        copyLabel="Copy Reversed Text"
      />

      <div className="flex flex-wrap items-center gap-1.5 mb-4 p-1.5 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
        {[
          { id: 'allChars', label: 'Reverse Entire Text' },
          { id: 'wordOrder', label: 'Reverse Word Order' },
          { id: 'eachLineChars', label: 'Reverse Characters per Line' },
          { id: 'eachWordChars', label: 'Flip Letters Inside Each Word' },
        ].map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => setMode(m.id as typeof mode)}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
              mode === m.id
                ? 'bg-white dark:bg-slate-800 text-blue-600 dark:text-blue-400 shadow-xs font-semibold'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
            Original Text
          </label>
          <textarea
            rows={7}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type or paste text to reverse..."
            className="w-full p-3.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
            Reversed Output
          </label>
          <textarea
            rows={7}
            readOnly
            value={output}
            placeholder="Reversed text will appear here..."
            className="w-full p-3.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-sm font-mono focus:outline-none"
          />
        </div>
      </div>
    </div>
  );
};

// 12. Text Repeater Online (/text-repeater)
export const TextRepeaterTool: React.FC = () => {
  const [text, setText] = useState('UtilBox ');
  const [count, setCount] = useState(10);
  const [delimiterMode, setDelimiterMode] = useState<'newline' | 'space' | 'comma' | 'none' | 'custom'>('newline');
  const [customDelimiter, setCustomDelimiter] = useState(' | ');
  const [addIndex, setAddIndex] = useState(false);

  const output = useMemo(() => {
    if (!text) return '';
    const safeCount = Math.min(5000, Math.max(1, Math.round(count)));
    let sep = '\n';
    if (delimiterMode === 'space') sep = ' ';
    else if (delimiterMode === 'comma') sep = ', ';
    else if (delimiterMode === 'none') sep = '';
    else if (delimiterMode === 'custom') sep = customDelimiter;

    const items: string[] = [];
    for (let i = 1; i <= safeCount; i++) {
      items.push(addIndex ? `${i}. ${text}` : text);
    }
    return items.join(sep);
  }, [text, count, delimiterMode, customDelimiter, addIndex]);

  return (
    <div>
      <WorkspaceToolbar
        onLoadSample={() => {
          setText('I will write clean, modular TypeScript code.');
          setCount(15);
          setDelimiterMode('newline');
          setAddIndex(true);
        }}
        onClear={() => setText('')}
        copyText={output}
        copyLabel="Copy Repeated Text"
      />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
            Repeat Count (1 – 5,000)
          </label>
          <input
            type="number"
            min={1}
            max={5000}
            value={count}
            onChange={(e) => setCount(Math.min(5000, Math.max(1, Number(e.target.value) || 1)))}
            className="w-full px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm font-mono tabular-nums"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
            Separator / Delimiter
          </label>
          <select
            value={delimiterMode}
            onChange={(e) => setDelimiterMode(e.target.value as typeof delimiterMode)}
            className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm"
          >
            <option value="newline">New Line (\n)</option>
            <option value="space">Single Space</option>
            <option value="comma">Comma + Space (, )</option>
            <option value="none">No Separator (Continuous)</option>
            <option value="custom">Custom Separator</option>
          </select>
        </div>
        {delimiterMode === 'custom' ? (
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Custom Separator String
            </label>
            <input
              type="text"
              value={customDelimiter}
              onChange={(e) => setCustomDelimiter(e.target.value)}
              className="w-full px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm font-mono"
            />
          </div>
        ) : (
          <div className="flex items-end pb-2">
            <label className="inline-flex items-center gap-2 text-xs cursor-pointer">
              <input
                type="checkbox"
                checked={addIndex}
                onChange={(e) => setAddIndex(e.target.checked)}
              />
              <span>Prefix with numbering (1., 2., 3...)</span>
            </label>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
            Word, Phrase, or Line to Repeat
          </label>
          <textarea
            rows={7}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Enter text or emoji to repeat..."
            className="w-full p-3.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
            Repeated Output ({output.length.toLocaleString()} chars)
          </label>
          <textarea
            rows={7}
            readOnly
            value={output}
            className="w-full p-3.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-sm font-mono focus:outline-none"
          />
        </div>
      </div>
    </div>
  );
};

// 13. Extract Emails from Text (/extract-emails)
export const ExtractEmailsTool: React.FC = () => {
  const [input, setInput] = useState('');
  const [deduplicate, setDeduplicate] = useState(true);
  const [lowercaseAll, setLowercaseAll] = useState(true);
  const [separator, setSeparator] = useState<'newline' | 'comma' | 'semicolon'>('newline');

  const result = useMemo(() => {
    if (!input.trim()) return { output: '', totalMatches: 0, finalCount: 0 };
    const matches = input.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g) || [];
    const totalMatches = matches.length;

    let list = matches.map((m) => (lowercaseAll ? m.toLowerCase() : m));
    if (deduplicate) {
      const seen = new Set<string>();
      list = list.filter((email) => {
        const key = email.toLowerCase();
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
      });
    }

    const sep = separator === 'newline' ? '\n' : separator === 'comma' ? ', ' : '; ';
    return {
      output: list.join(sep),
      totalMatches,
      finalCount: list.length,
    };
  }, [input, deduplicate, lowercaseAll, separator]);

  return (
    <div>
      <WorkspaceToolbar
        onLoadSample={() =>
          setInput(
            `Contact our engineering leads at dev@utilbox.dev or support@utilbox.fsite.workers.dev. For billing inquiries reach out to billing@example.org (cc: DEV@utilbox.dev and sales.team@company.co.in).`
          )
        }
        onClear={() => setInput('')}
        copyText={result.output}
        copyLabel={`Copy ${result.finalCount} Email(s)`}
      />

      <div className="flex flex-wrap items-center gap-5 mb-4 p-3 rounded-lg bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 text-xs">
        <label className="inline-flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={deduplicate}
            onChange={(e) => setDeduplicate(e.target.checked)}
          />
          <span>Remove duplicate email addresses</span>
        </label>
        <label className="inline-flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={lowercaseAll}
            onChange={(e) => setLowercaseAll(e.target.checked)}
          />
          <span>Normalize all to lowercase</span>
        </label>
        <div className="flex items-center gap-2">
          <span>Output Separator:</span>
          <select
            value={separator}
            onChange={(e) => setSeparator(e.target.value as typeof separator)}
            className="px-2 py-1 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900"
          >
            <option value="newline">One per line</option>
            <option value="comma">Comma-separated (, )</option>
            <option value="semicolon">Semicolon-separated (; )</option>
          </select>
        </div>
        <div className="ml-auto font-mono tabular-nums text-slate-600 dark:text-slate-400">
          Found: <strong>{result.totalMatches}</strong> · Unique: <strong className="text-blue-600 dark:text-blue-400">{result.finalCount}</strong>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
            Raw Text, HTML, or Log Content
          </label>
          <textarea
            rows={8}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Paste raw text, web page source, or email threads containing email addresses..."
            className="w-full p-3.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
            Extracted Email Addresses
          </label>
          <textarea
            rows={8}
            readOnly
            value={result.output}
            placeholder="Extracted emails will appear here..."
            className="w-full p-3.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-sm font-mono focus:outline-none"
          />
        </div>
      </div>
    </div>
  );
};

// 14. Extract URLs from Text (/extract-urls)
export const ExtractUrlsTool: React.FC = () => {
  const [input, setInput] = useState('');
  const [deduplicate, setDeduplicate] = useState(true);
  const [stripTrailingPunctuation, setStripTrailingPunctuation] = useState(true);

  const result = useMemo(() => {
    if (!input.trim()) return { output: '', totalFound: 0, uniqueCount: 0 };
    const rawMatches = input.match(/https?:\/\/[^\s"'<>]+/gi) || [];
    let cleaned = rawMatches.map((u) =>
      stripTrailingPunctuation ? u.replace(/[.,;!?)]+$/, '') : u
    );

    const totalFound = cleaned.length;
    if (deduplicate) {
      cleaned = Array.from(new Set(cleaned));
    }

    return {
      output: cleaned.join('\n'),
      totalFound,
      uniqueCount: cleaned.length,
    };
  }, [input, deduplicate, stripTrailingPunctuation]);

  return (
    <div>
      <WorkspaceToolbar
        onLoadSample={() =>
          setInput(
            `Explore our top utilities at https://utilbox.fsite.workers.dev/gst-calculator and https://utilbox.fsite.workers.dev/merge-pdf. Full sitemap is published at https://utilbox.fsite.workers.dev/sitemap.xml (duplicate link: https://utilbox.fsite.workers.dev/gst-calculator).`
          )
        }
        onClear={() => setInput('')}
        copyText={result.output}
        copyLabel={`Copy ${result.uniqueCount} URL(s)`}
      />

      <div className="flex flex-wrap items-center gap-5 mb-4 p-3 rounded-lg bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 text-xs">
        <label className="inline-flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={deduplicate}
            onChange={(e) => setDeduplicate(e.target.checked)}
          />
          <span>Remove duplicate URLs</span>
        </label>
        <label className="inline-flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={stripTrailingPunctuation}
            onChange={(e) => setStripTrailingPunctuation(e.target.checked)}
          />
          <span>Strip trailing sentence punctuation (periods, commas, closing parentheses)</span>
        </label>
        <div className="ml-auto font-mono tabular-nums text-slate-600 dark:text-slate-400">
          Total Matches: <strong>{result.totalFound}</strong> · Extracted: <strong className="text-blue-600 dark:text-blue-400">{result.uniqueCount}</strong>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
            Source Text, Markdown, or HTML
          </label>
          <textarea
            rows={8}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Paste text, chat logs, or HTML source containing http:// or https:// links..."
            className="w-full p-3.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
            Extracted HTTP/HTTPS Links (One per line)
          </label>
          <textarea
            rows={8}
            readOnly
            value={result.output}
            placeholder="https:// links will appear here..."
            className="w-full p-3.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-blue-700 dark:text-blue-400 text-sm font-mono focus:outline-none"
          />
        </div>
      </div>
    </div>
  );
};

