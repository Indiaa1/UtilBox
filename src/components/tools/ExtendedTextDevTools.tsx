import React, { useState, useMemo, useEffect } from 'react';
import { WorkspaceToolbar } from '../ui/ToolActionToolbar';

// ==================== GROUP G: TEXT, LIST & PRODUCTIVITY TOOLS (79-87) ====================

const MORSE_MAP: Record<string, string> = {
  A: '.-', B: '-...', C: '-.-.', D: '-..', E: '.', F: '..-.', G: '--.', H: '....',
  I: '..', J: '.---', K: '-.-', L: '.-..', M: '--', N: '-.', O: '---', P: '.--.',
  Q: '--.-', R: '.-.', S: '...', T: '-', U: '..-', V: '...-', W: '.--', X: '-..-',
  Y: '-.--', Z: '--..', '0': '-----', '1': '.----', '2': '..---', '3': '...--',
  '4': '....-', '5': '.....', '6': '-....', '7': '--...', '8': '---..', '9': '----.',
  ' ': '/',
};

function toUnicodeStyle(text: string, offsetUpper: number, offsetLower: number): string {
  return Array.from(text)
    .map((ch) => {
      const code = ch.charCodeAt(0);
      if (code >= 65 && code <= 90) return String.fromCodePoint(offsetUpper + (code - 65));
      if (code >= 97 && code <= 122) return String.fromCodePoint(offsetLower + (code - 97));
      return ch;
    })
    .join('');
}

export const TextProductivityWorkspace: React.FC<{
  mode:
    | 'line-number-adder'
    | 'word-frequency-counter'
    | 'text-to-binary'
    | 'morse-code-converter'
    | 'random-line-picker'
    | 'list-shuffler'
    | 'bold-italic-text-generator'
    | 'invisible-character-copier'
    | 'hashtag-generator-from-text';
}> = ({ mode }) => {
  const [input, setInput] = useState(() => {
    if (mode === 'random-line-picker' || mode === 'list-shuffler' || mode === 'line-number-adder') {
      return 'Priya Sharma\nArjun Mehta\nRohan Verma\nAnanya Nair\nVikram Singh';
    }
    if (mode === 'hashtag-generator-from-text') {
      return 'react typescript web development cloudflare workers seo tips';
    }
    return 'UtilBox runs 100% locally inside your web browser. Fast, private, and free browser utilities.';
  });
  const [seed, setSeed] = useState(1);
  const [pickCount, setPickCount] = useState(1);

  const output = useMemo(() => {
    if (mode === 'invisible-character-copier') {
      return '\u200B\u2800\u3164'; // Zero-width space + Braille blank + Hangul filler
    }
    if (!input.trim()) return '';
    if (mode === 'line-number-adder') {
      return input
        .split('\n')
        .map((line, i) => `${i + 1}. ${line}`)
        .join('\n');
    }
    if (mode === 'word-frequency-counter') {
      const words = input
        .toLowerCase()
        .replace(/[^a-z0-9\s]/g, '')
        .split(/\s+/)
        .filter(Boolean);
      const counts: Record<string, number> = {};
      words.forEach((w) => {
        counts[w] = (counts[w] || 0) + 1;
      });
      return Object.entries(counts)
        .sort((a, b) => b[1] - a[1])
        .map(([w, c]) => `${w}: ${c} (${((c / Math.max(1, words.length)) * 100).toFixed(1)}%)`)
        .join('\n');
    }
    if (mode === 'text-to-binary') {
      const isBinary = /^[01\s]+$/.test(input.trim());
      if (isBinary) {
        return input
          .trim()
          .split(/\s+/)
          .map((b) => String.fromCharCode(parseInt(b, 2)))
          .join('');
      }
      return Array.from(input)
        .map((ch) => ch.charCodeAt(0).toString(2).padStart(8, '0'))
        .join(' ');
    }
    if (mode === 'morse-code-converter') {
      return Array.from(input.toUpperCase())
        .map((ch) => MORSE_MAP[ch] || ch)
        .join(' ');
    }
    if (mode === 'random-line-picker' || mode === 'list-shuffler') {
      const lines = input
        .split('\n')
        .map((l) => l.trim())
        .filter(Boolean);
      const copy = [...lines];
      for (let i = copy.length - 1; i > 0; i--) {
        const j = (i * 17 + seed * 31) % (i + 1);
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      return mode === 'random-line-picker'
        ? copy.slice(0, Math.max(1, pickCount)).join('\n')
        : copy.join('\n');
    }
    if (mode === 'bold-italic-text-generator') {
      const boldSans = toUnicodeStyle(input, 0x1d5d4, 0x1d5ee);
      const italicSans = toUnicodeStyle(input, 0x1d608, 0x1d622);
      const boldItalic = toUnicodeStyle(input, 0x1d63c, 0x1d656);
      const mono = toUnicodeStyle(input, 0x1d670, 0x1d68a);
      return `Bold Sans: ${boldSans}\nItalic Sans: ${italicSans}\nBold Italic: ${boldItalic}\nMonospace: ${mono}`;
    }
    if (mode === 'hashtag-generator-from-text') {
      const tokens = input
        .split(/[\s,]+/)
        .map((t) => t.replace(/[^a-zA-Z0-9]/g, ''))
        .filter((t) => t.length > 1);
      const unique = Array.from(new Set(tokens));
      return unique.map((t) => `#${t.charAt(0).toUpperCase() + t.slice(1)}`).join(' ');
    }
    return input;
  }, [input, mode, seed, pickCount]);

  return (
    <div>
      <WorkspaceToolbar
        onLoadSample={() => setSeed((s) => s + 1)}
        onClear={() => setInput('')}
        copyText={output}
        copyLabel={mode === 'invisible-character-copier' ? 'Copy Invisible Blank Character' : 'Copy Output'}
      />

      {(mode === 'random-line-picker' || mode === 'list-shuffler') && (
        <div className="flex flex-wrap items-center gap-3 mb-4">
          {mode === 'random-line-picker' && (
            <div className="flex items-center gap-2">
              <label className="text-xs font-semibold">Winners / Items to Pick:</label>
              <input
                type="number"
                min={1}
                max={50}
                value={pickCount}
                onChange={(e) => setPickCount(Math.max(1, Number(e.target.value) || 1))}
                className="w-20 px-2.5 py-1.5 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs font-mono"
              />
            </div>
          )}
          <button
            type="button"
            onClick={() => setSeed((s) => s + 7)}
            className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold cursor-pointer"
          >
            {mode === 'random-line-picker' ? 'Pick Random Winner(s)' : 'Reshuffle List'}
          </button>
        </div>
      )}

      {mode === 'invisible-character-copier' ? (
        <div className="p-5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2">
          <div className="text-sm font-bold">Unicode Blank / Invisible Characters Ready</div>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            Click &ldquo;Copy Invisible Blank Character&rdquo; above to copy zero-width (`U+200B`), Braille blank (`U+2800`), and Hangul filler (`U+3164`) characters to your clipboard.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold mb-1">Input Text / List</label>
            <textarea
              rows={8}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="w-full p-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs font-mono"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Processed Result</label>
            <textarea
              rows={8}
              readOnly
              value={output}
              className="w-full p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-xs font-mono"
            />
          </div>
        </div>
      )}
    </div>
  );
};

export const LineNumberAdderTool: React.FC = () => <TextProductivityWorkspace mode="line-number-adder" />;
export const WordFrequencyCounterTool: React.FC = () => <TextProductivityWorkspace mode="word-frequency-counter" />;
export const TextToBinaryTool: React.FC = () => <TextProductivityWorkspace mode="text-to-binary" />;
export const MorseCodeConverterTool: React.FC = () => <TextProductivityWorkspace mode="morse-code-converter" />;
export const RandomLinePickerTool: React.FC = () => <TextProductivityWorkspace mode="random-line-picker" />;
export const ListShufflerTool: React.FC = () => <TextProductivityWorkspace mode="list-shuffler" />;
export const BoldItalicTextGeneratorTool: React.FC = () => <TextProductivityWorkspace mode="bold-italic-text-generator" />;
export const InvisibleCharacterCopierTool: React.FC = () => <TextProductivityWorkspace mode="invisible-character-copier" />;
export const HashtagGeneratorFromTextTool: React.FC = () => <TextProductivityWorkspace mode="hashtag-generator-from-text" />;

// ==================== GROUP H: DEVELOPER, WEB & SECURITY TOOLS (88-97) ====================

export const DeveloperWebWorkspace: React.FC<{
  mode:
    | 'csv-to-json'
    | 'url-encoder-decoder'
    | 'html-entity-converter'
    | 'uuid-generator'
    | 'hash-generator'
    | 'lorem-ipsum-generator'
    | 'cron-explainer'
    | 'jwt-decoder'
    | 'px-to-rem-converter'
    | 'color-hex-rgb-converter';
}> = ({ mode }) => {
  const [input, setInput] = useState(() => {
    switch (mode) {
      case 'csv-to-json':
        return 'id,name,role\n1,Priya,Admin\n2,Arjun,Developer';
      case 'url-encoder-decoder':
        return 'https://utilbox.fsite.workers.dev/?q=pdf & image tools';
      case 'html-entity-converter':
        return '<div class="card">50 &amp; 100% Free Browser Utilities</div>';
      case 'uuid-generator':
        return '5';
      case 'hash-generator':
        return 'UtilBox-Client-Side-SHA256';
      case 'lorem-ipsum-generator':
        return '3';
      case 'cron-explainer':
        return '30 9 * * 1-5';
      case 'jwt-decoder':
        return 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ1dGlsYm94LXVzZXIiLCJuYW1lIjoiVXRpbEJveCBEZXYiLCJpYXQiOjE3MzMyMDAwMDB9.signature';
      case 'px-to-rem-converter':
        return '24';
      case 'color-hex-rgb-converter':
        return '#2563EB';
    }
  });
  const [subMode, setSubMode] = useState<'encode' | 'decode'>('encode');
  const [rootPx, setRootPx] = useState(16);
  const [sha256Hex, setSha256Hex] = useState('');

  useEffect(() => {
    if (mode !== 'hash-generator' || typeof window === 'undefined' || !window.crypto?.subtle) return;
    const runHash = async () => {
      const bytes = new TextEncoder().encode(input);
      const buf = await window.crypto.subtle.digest('SHA-256', bytes);
      const hex = Array.from(new Uint8Array(buf))
        .map((b) => b.toString(16).padStart(2, '0'))
        .join('');
      setSha256Hex(hex);
    };
    runHash();
  }, [input, mode]);

  const output = useMemo(() => {
    if (mode === 'csv-to-json') {
      const lines = input.trim().split('\n').filter(Boolean);
      if (lines.length < 2) return '[]';
      const headers = lines[0].split(',').map((h) => h.trim());
      const rows = lines.slice(1).map((line) => {
        const cols = line.split(',').map((c) => c.trim());
        const obj: Record<string, string> = {};
        headers.forEach((h, i) => {
          obj[h] = cols[i] ?? '';
        });
        return obj;
      });
      return JSON.stringify(rows, null, 2);
    }
    if (mode === 'url-encoder-decoder') {
      try {
        return subMode === 'encode' ? encodeURIComponent(input) : decodeURIComponent(input);
      } catch {
        return 'Malformed URI sequence';
      }
    }
    if (mode === 'html-entity-converter') {
      if (subMode === 'encode') {
        return input
          .replace(/&/g, '&amp;')
          .replace(/</g, '&lt;')
          .replace(/>/g, '&gt;')
          .replace(/"/g, '&quot;')
          .replace(/'/g, '&#39;');
      }
      return input
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/&quot;/g, '"')
        .replace(/&#39;/g, "'")
        .replace(/&amp;/g, '&');
    }
    if (mode === 'uuid-generator') {
      const count = Math.min(25, Math.max(1, parseInt(input, 10) || 5));
      return Array.from({ length: count }, (_, idx) => {
        if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
          return crypto.randomUUID();
        }
        return `550e8400-e29b-41d4-a716-44665544000${idx}`;
      }).join('\n');
    }
    if (mode === 'hash-generator') {
      return `SHA-256: ${sha256Hex || 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855'}`;
    }
    if (mode === 'lorem-ipsum-generator') {
      const count = Math.min(10, Math.max(1, parseInt(input, 10) || 3));
      const para =
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.';
      return Array.from({ length: count }, () => para).join('\n\n');
    }
    if (mode === 'cron-explainer') {
      const parts = input.trim().split(/\s+/);
      if (parts.length < 5) return 'Enter a 5-field cron expression (minute hour day-of-month month day-of-week)';
      const [m, h, dom, mon, dow] = parts;
      return `Schedule Explanation:\n• Minute: ${m}\n• Hour: ${h}\n• Day of Month: ${dom}\n• Month: ${mon}\n• Day of Week: ${dow} (e.g., 1-5 = Monday through Friday)`;
    }
    if (mode === 'jwt-decoder') {
      try {
        const parts = input.trim().split('.');
        if (parts.length < 2) return 'Invalid JWT format (expected header.payload.signature)';
        const decodeSeg = (seg: string) => {
          const base64 = seg.replace(/-/g, '+').replace(/_/g, '/');
          const json = typeof window !== 'undefined' ? window.atob(base64) : '{}';
          return JSON.parse(json);
        };
        return JSON.stringify(
          {
            header: decodeSeg(parts[0]),
            payload: decodeSeg(parts[1]),
          },
          null,
          2
        );
      } catch {
        return 'Unable to decode JWT Base64URL segments.';
      }
    }
    if (mode === 'px-to-rem-converter') {
      const px = parseFloat(input) || 16;
      const base = Math.max(1, rootPx);
      const rem = px / base;
      return `${px}px = ${rem.toFixed(4)}rem (Root: ${base}px)\nCSS: font-size: ${rem.toFixed(3)}rem; /* ${px}px */`;
    }
    if (mode === 'color-hex-rgb-converter') {
      const clean = input.trim().replace('#', '');
      const full =
        clean.length === 3
          ? clean.split('').map((c) => c + c).join('')
          : clean.padEnd(6, '0').slice(0, 6);
      const r = parseInt(full.slice(0, 2), 16) || 0;
      const g = parseInt(full.slice(2, 4), 16) || 0;
      const b = parseInt(full.slice(4, 6), 16) || 0;
      return `HEX: #${full.toUpperCase()}\nRGB: rgb(${r}, ${g}, ${b})\nCSS Custom Prop: --brand-color: #${full.toUpperCase()};`;
    }
    return input;
  }, [input, mode, subMode, rootPx, sha256Hex]);

  return (
    <div>
      <WorkspaceToolbar
        onLoadSample={() => setInput((v) => v)}
        onClear={() => setInput('')}
        copyText={output}
        copyLabel="Copy Developer Output"
      />

      {(mode === 'url-encoder-decoder' || mode === 'html-entity-converter') && (
        <div className="flex gap-2 mb-4">
          <button
            type="button"
            onClick={() => setSubMode('encode')}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg border cursor-pointer ${
              subMode === 'encode' ? 'bg-blue-600 text-white border-blue-600' : 'bg-slate-50 dark:bg-slate-900'
            }`}
          >
            Encode
          </button>
          <button
            type="button"
            onClick={() => setSubMode('decode')}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg border cursor-pointer ${
              subMode === 'decode' ? 'bg-blue-600 text-white border-blue-600' : 'bg-slate-50 dark:bg-slate-900'
            }`}
          >
            Decode
          </button>
        </div>
      )}

      {mode === 'px-to-rem-converter' && (
        <div className="mb-4 flex items-center gap-3">
          <label className="text-xs font-semibold">Root Font Size (px):</label>
          <input
            type="number"
            value={rootPx}
            onChange={(e) => setRootPx(Number(e.target.value) || 16)}
            className="w-24 px-2.5 py-1.5 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs font-mono"
          />
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold mb-1">Input</label>
          <textarea
            rows={7}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="w-full p-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs font-mono"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold mb-1">Output</label>
          <textarea
            rows={7}
            readOnly
            value={output}
            className="w-full p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-xs font-mono"
          />
        </div>
      </div>
    </div>
  );
};

export const CsvToJsonTool: React.FC = () => <DeveloperWebWorkspace mode="csv-to-json" />;
export const UrlEncoderDecoderTool: React.FC = () => <DeveloperWebWorkspace mode="url-encoder-decoder" />;
export const HtmlEntityConverterTool: React.FC = () => <DeveloperWebWorkspace mode="html-entity-converter" />;
export const UuidGeneratorTool: React.FC = () => <DeveloperWebWorkspace mode="uuid-generator" />;
export const HashGeneratorTool: React.FC = () => <DeveloperWebWorkspace mode="hash-generator" />;
export const LoremIpsumGeneratorTool: React.FC = () => <DeveloperWebWorkspace mode="lorem-ipsum-generator" />;
export const CronExplainerTool: React.FC = () => <DeveloperWebWorkspace mode="cron-explainer" />;
export const JwtDecoderTool: React.FC = () => <DeveloperWebWorkspace mode="jwt-decoder" />;
export const PxToRemConverterTool: React.FC = () => <DeveloperWebWorkspace mode="px-to-rem-converter" />;
export const ColorHexRgbConverterTool: React.FC = () => <DeveloperWebWorkspace mode="color-hex-rgb-converter" />;
