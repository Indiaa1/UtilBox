import React, { useState, useMemo } from 'react';
import { WorkspaceToolbar, CopyButton } from '../ui/ToolActionToolbar';

// 1. Word, Character & Reading Time Counter (/word-character-counter)
export const WordCharacterCounterTool: React.FC = () => {
  const [text, setText] = useState('');
  const [wpm, setWpm] = useState(200);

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

    const safeWpm = wpm > 0 ? wpm : 200;
    const totalSeconds = Math.ceil((words / safeWpm) * 60);
    const readMin = Math.floor(totalSeconds / 60);
    const readSec = totalSeconds % 60;
    const readingTimeStr =
      words === 0
        ? '0s'
        : readMin > 0
        ? `${readMin}m ${readSec}s`
        : `${readSec}s`;

    return {
      words,
      charsWithSpaces,
      charsWithoutSpaces,
      sentences,
      paragraphs,
      lines,
      readingTimeStr,
    };
  }, [text, wpm]);

  const loadSample = () => {
    setText(
      `UtilBox runs 100% locally inside your web browser. Every text transformation, social media caption preview, and financial calculation happens instantaneously on your device without sending data to external servers.\n\nWhether you are drafting long-form technical documentation, optimizing article meta descriptions, or preparing a video script, live word and character metrics help you hit exact editorial targets.`
    );
  };

  const summaryReport = `Words: ${stats.words} | Characters: ${stats.charsWithSpaces} (No spaces: ${stats.charsWithoutSpaces}) | Sentences: ${stats.sentences} | Paragraphs: ${stats.paragraphs} | Lines: ${stats.lines} | Reading Time: ${stats.readingTimeStr}`;

  return (
    <div>
      <WorkspaceToolbar
        onLoadSample={loadSample}
        onClear={() => setText('')}
        copyText={text ? `${summaryReport}\n\n${text}` : ''}
        copyLabel="Copy Text & Stats"
      />

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-5">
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
      </div>

      <div className="flex items-center justify-between gap-4 mb-2">
        <label htmlFor="word-counter-input" className="text-xs font-semibold text-slate-700 dark:text-slate-300">
          Type or paste your text below
        </label>
        <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400">
          <label htmlFor="wpm-speed">Reading speed (WPM):</label>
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
export const RemoveDuplicateLinesTool: React.FC = () => {
  const [input, setInput] = useState('');
  const [caseSensitive, setCaseSensitive] = useState(false);
  const [trimLines, setTrimLines] = useState(true);
  const [removeEmpty, setRemoveEmpty] = useState(true);

  const result = useMemo(() => {
    if (!input) {
      return { output: '', originalCount: 0, uniqueCount: 0, removedCount: 0 };
    }
    const rawLines = input.split(/\r\n|\r|\n/);
    const seen = new Set<string>();
    const uniqueLines: string[] = [];
    let removedCount = 0;

    for (const rawLine of rawLines) {
      const line = trimLines ? rawLine.trim() : rawLine;
      if (removeEmpty && line.length === 0) {
        removedCount++;
        continue;
      }
      const key = caseSensitive ? line : line.toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        uniqueLines.push(line);
      } else {
        removedCount++;
      }
    }

    return {
      output: uniqueLines.join('\n'),
      originalCount: rawLines.length,
      uniqueCount: uniqueLines.length,
      removedCount,
    };
  }, [input, caseSensitive, trimLines, removeEmpty]);

  const loadSample = () => {
    setInput(
      `apple@example.com\nbanana@example.com\nAPPLE@example.com\ncherry@example.com\nbanana@example.com\n\ndate@example.com\ncherry@example.com`
    );
  };

  return (
    <div>
      <WorkspaceToolbar
        onLoadSample={loadSample}
        onClear={() => setInput('')}
        copyText={result.output}
        copyLabel="Copy Unique Lines"
      />

      <div className="flex flex-wrap items-center gap-5 mb-4 p-3 rounded-lg bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 text-xs">
        <label className="inline-flex items-center gap-2 cursor-pointer text-slate-700 dark:text-slate-300">
          <input
            type="checkbox"
            checked={caseSensitive}
            onChange={(e) => setCaseSensitive(e.target.checked)}
            className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
          />
          <span>Case-sensitive matching</span>
        </label>
        <label className="inline-flex items-center gap-2 cursor-pointer text-slate-700 dark:text-slate-300">
          <input
            type="checkbox"
            checked={trimLines}
            onChange={(e) => setTrimLines(e.target.checked)}
            className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
          />
          <span>Trim leading & trailing whitespace</span>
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

        <div className="ml-auto flex items-center gap-3 text-slate-600 dark:text-slate-400 tabular-nums">
          <span>Input: <strong className="text-slate-900 dark:text-white">{result.originalCount}</strong></span>
          <span>·</span>
          <span>Unique: <strong className="text-emerald-600 dark:text-emerald-400">{result.uniqueCount}</strong></span>
          <span>·</span>
          <span>Removed: <strong className="text-amber-600 dark:text-amber-400">{result.removedCount}</strong></span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
            Original List (One item per line)
          </label>
          <textarea
            rows={10}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Paste lines containing duplicates here..."
            className="w-full p-3.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
            Deduplicated Result (Order Preserved)
          </label>
          <textarea
            rows={10}
            readOnly
            value={result.output}
            placeholder="Unique lines will appear here immediately..."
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
type CaseMode = 'UPPERCASE' | 'lowercase' | 'Title Case' | 'Sentence case' | 'camelCase' | 'snake_case' | 'kebab-case';

const SMALL_WORDS = new Set(['a', 'an', 'and', 'as', 'at', 'but', 'by', 'for', 'in', 'nor', 'of', 'on', 'or', 'so', 'the', 'to', 'up', 'yet']);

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
          .replace(/(^\s*[a-z]|[.!?]\s+[a-z])/g, (match) => match.toUpperCase());
      case 'camelCase':
        return input
          .split(/\r\n|\r|\n/)
          .map((line) => {
            const words = line
              .trim()
              .replace(/[^a-zA-Z0-9\s_-]/g, '')
              .split(/[\s_-]+/)
              .filter(Boolean);
            return words
              .map((w, i) =>
                i === 0
                  ? w.toLowerCase()
                  : w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()
              )
              .join('');
          })
          .join('\n');
      case 'snake_case':
        return input
          .split(/\r\n|\r|\n/)
          .map((line) =>
            line
              .trim()
              .replace(/([a-z])([A-Z])/g, '$1_$2')
              .replace(/[^a-zA-Z0-9]+/g, '_')
              .replace(/^_+|_+$/g, '')
              .toLowerCase()
          )
          .join('\n');
      case 'kebab-case':
        return input
          .split(/\r\n|\r|\n/)
          .map((line) =>
            line
              .trim()
              .replace(/([a-z])([A-Z])/g, '$1-$2')
              .replace(/[^a-zA-Z0-9]+/g, '-')
              .replace(/^-+|-+$/g, '')
              .toLowerCase()
          )
          .join('\n');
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
    'snake_case',
    'kebab-case',
  ];

  return (
    <div>
      <WorkspaceToolbar
        onLoadSample={() =>
          setInput('how to build fast client side micro tools in modern typescript')
        }
        onClear={() => setInput('')}
        copyText={converted}
        copyLabel={`Copy ${mode}`}
      />

      <div className="flex flex-wrap items-center gap-1.5 mb-4 p-1.5 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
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

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
            Source Text
          </label>
          <textarea
            rows={8}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Enter or paste text to convert case..."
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
          <span>Strip Emojis & Pictographs</span>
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
