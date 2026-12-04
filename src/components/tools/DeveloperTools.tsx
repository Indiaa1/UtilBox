import React, { useState, useMemo, useEffect, useCallback } from 'react';
import QRCode from 'qrcode';
import { RefreshCw, Download } from 'lucide-react';
import { WorkspaceToolbar } from '../ui/ToolActionToolbar';

// 1. QR Code Generator (/qr-code-generator)
export const QrCodeGeneratorTool: React.FC = () => {
  const [mode, setMode] = useState<'url' | 'text' | 'wifi' | 'email'>('url');
  const [textValue, setTextValue] = useState('https://utilbox.fsite.workers.dev/');
  const [wifiSsid, setWifiSsid] = useState('UtilBox_Studio_5G');
  const [wifiPassword, setWifiPassword] = useState('FastLocalTools2026');
  const [wifiEncryption, setWifiEncryption] = useState<'WPA' | 'WEP' | 'nopass'>('WPA');
  const [emailTo, setEmailTo] = useState('hello@utilbox.fsite.workers.dev');
  const [emailSubject, setEmailSubject] = useState('UtilBox Feedback');

  const [size, setSize] = useState(280);
  const [fgColor, setFgColor] = useState('#0f172a');
  const [bgColor, setBgColor] = useState('#ffffff');

  const [pngUrl, setPngUrl] = useState('');
  const [svgMarkup, setSvgMarkup] = useState('');

  const payload = useMemo(() => {
    if (mode === 'wifi') {
      if (!wifiSsid.trim()) return '';
      return `WIFI:T:${wifiEncryption};S:${wifiSsid.trim()};P:${wifiPassword};;`;
    }
    if (mode === 'email') {
      if (!emailTo.trim()) return '';
      return `mailto:${emailTo.trim()}?subject=${encodeURIComponent(emailSubject)}`;
    }
    return textValue.trim();
  }, [mode, textValue, wifiSsid, wifiPassword, wifiEncryption, emailTo, emailSubject]);

  useEffect(() => {
    if (!payload) {
      setPngUrl('');
      setSvgMarkup('');
      return;
    }
    let active = true;
    QRCode.toDataURL(payload, {
      width: size,
      margin: 2,
      color: { dark: fgColor, light: bgColor },
    })
      .then((url) => {
        if (active) setPngUrl(url);
      })
      .catch(() => {
        if (active) setPngUrl('');
      });

    QRCode.toString(payload, {
      type: 'svg',
      width: size,
      margin: 2,
      color: { dark: fgColor, light: bgColor },
    })
      .then((svg) => {
        if (active) setSvgMarkup(svg);
      })
      .catch(() => {
        if (active) setSvgMarkup('');
      });

    return () => {
      active = false;
    };
  }, [payload, size, fgColor, bgColor]);

  const svgDownloadUrl = useMemo(() => {
    if (!svgMarkup) return '';
    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgMarkup)}`;
  }, [svgMarkup]);

  return (
    <div>
      <WorkspaceToolbar
        onLoadSample={() => {
          setMode('url');
          setTextValue('https://utilbox.fsite.workers.dev/qr-code-generator');
          setFgColor('#1d4ed8');
          setBgColor('#ffffff');
        }}
        onClear={() => {
          setTextValue('');
          setWifiSsid('');
          setEmailTo('');
        }}
        copyText={svgMarkup || payload}
        copyLabel={svgMarkup ? 'Copy SVG Code' : 'Copy QR Payload'}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 space-y-4">
          <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
            {[
              { id: 'url', label: 'Website URL' },
              { id: 'text', label: 'Plain Text' },
              { id: 'wifi', label: 'Wi-Fi Login' },
              { id: 'email', label: 'Email Link' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setMode(tab.id as 'url' | 'text' | 'wifi' | 'email')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                  mode === tab.id
                    ? 'bg-white dark:bg-slate-800 text-blue-600 dark:text-blue-400 shadow-xs'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {(mode === 'url' || mode === 'text') && (
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                {mode === 'url' ? 'Destination Website URL' : 'Text Content to Encode'}
              </label>
              <textarea
                rows={4}
                value={textValue}
                onChange={(e) => setTextValue(e.target.value)}
                placeholder={
                  mode === 'url' ? 'https://utilbox.fsite.workers.dev/' : 'Enter text, vCard, or note...'
                }
                className="w-full p-3.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm font-mono"
              />
            </div>
          )}

          {mode === 'wifi' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold mb-1">Wi-Fi Network Name (SSID)</label>
                <input
                  type="text"
                  value={wifiSsid}
                  onChange={(e) => setWifiSsid(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm font-mono"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Wi-Fi Password</label>
                <input
                  type="text"
                  value={wifiPassword}
                  onChange={(e) => setWifiPassword(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm font-mono"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Security Type</label>
                <select
                  value={wifiEncryption}
                  onChange={(e) => setWifiEncryption(e.target.value as 'WPA' | 'WEP' | 'nopass')}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm"
                >
                  <option value="WPA">WPA / WPA2 / WPA3</option>
                  <option value="WEP">WEP</option>
                  <option value="nopass">Open (No Password)</option>
                </select>
              </div>
            </div>
          )}

          {mode === 'email' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold mb-1">Recipient Email</label>
                <input
                  type="email"
                  value={emailTo}
                  onChange={(e) => setEmailTo(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm font-mono"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Subject Line</label>
                <input
                  type="text"
                  value={emailSubject}
                  onChange={(e) => setEmailSubject(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm"
                />
              </div>
            </div>
          )}

          <div className="grid grid-cols-3 gap-3 p-3.5 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs">
            <div>
              <label className="block font-semibold mb-1">Size ({size}px)</label>
              <input
                type="range"
                min={160}
                max={512}
                step={16}
                value={size}
                onChange={(e) => setSize(Number(e.target.value))}
                className="w-full"
              />
            </div>
            <div>
              <label className="block font-semibold mb-1">Foreground</label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={fgColor}
                  onChange={(e) => setFgColor(e.target.value)}
                  className="w-7 h-7 rounded cursor-pointer"
                />
                <span className="font-mono">{fgColor}</span>
              </div>
            </div>
            <div>
              <label className="block font-semibold mb-1">Background</label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={bgColor}
                  onChange={(e) => setBgColor(e.target.value)}
                  className="w-7 h-7 rounded cursor-pointer"
                />
                <span className="font-mono">{bgColor}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 p-5 rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 flex flex-col items-center justify-between">
          {pngUrl ? (
            <>
              <div className="p-3 bg-white rounded-xl border border-slate-200 shadow-xs">
                <img
                  src={pngUrl}
                  alt="Generated QR Code"
                  className="w-48 h-48 object-contain"
                />
              </div>

              <div className="w-full grid grid-cols-2 gap-2.5 mt-4">
                <a
                  href={pngUrl}
                  download="utilbox-qrcode.png"
                  className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download PNG</span>
                </a>
                <a
                  href={svgDownloadUrl}
                  download="utilbox-qrcode.svg"
                  className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 text-xs font-semibold text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 hover:border-blue-500 rounded-lg transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download SVG</span>
                </a>
              </div>
            </>
          ) : (
            <div className="py-16 text-xs text-slate-500 text-center">
              Enter a URL, text, or Wi-Fi credentials to generate a live QR code.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// 2. Strong Password Generator (/password-generator)
export const PasswordGeneratorTool: React.FC = () => {
  const [length, setLength] = useState(16);
  const [useUpper, setUseUpper] = useState(true);
  const [useLower, setUseLower] = useState(true);
  const [useNumbers, setUseNumbers] = useState(true);
  const [useSymbols, setUseSymbols] = useState(true);
  const [excludeAmbiguous, setExcludeAmbiguous] = useState(false);
  const [password, setPassword] = useState('');

  const generatePassword = useCallback(() => {
    let upper = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    let lower = 'abcdefghijklmnopqrstuvwxyz';
    let nums = '0123456789';
    const syms = '!@#$%^&*()-_=+[]{};:,.<>?';

    if (excludeAmbiguous) {
      upper = upper.replace(/[IO]/g, '');
      lower = lower.replace(/[lo]/g, '');
      nums = nums.replace(/[01]/g, '');
    }

    let pool = '';
    if (useUpper) pool += upper;
    if (useLower) pool += lower;
    if (useNumbers) pool += nums;
    if (useSymbols) pool += syms;

    if (!pool) {
      setPassword('');
      return;
    }

    const safeLen = Math.min(128, Math.max(4, length));
    const randValues = new Uint32Array(safeLen);
    if (typeof window !== 'undefined' && window.crypto?.getRandomValues) {
      window.crypto.getRandomValues(randValues);
    } else {
      for (let i = 0; i < safeLen; i++) {
        randValues[i] = Math.floor(Math.random() * pool.length);
      }
    }

    let out = '';
    for (let i = 0; i < safeLen; i++) {
      out += pool[randValues[i] % pool.length];
    }
    setPassword(out);
  }, [length, useUpper, useLower, useNumbers, useSymbols, excludeAmbiguous]);

  useEffect(() => {
    generatePassword();
  }, [generatePassword]);

  const entropyBits = useMemo(() => {
    let poolSize = 0;
    if (useUpper) poolSize += excludeAmbiguous ? 24 : 26;
    if (useLower) poolSize += excludeAmbiguous ? 24 : 26;
    if (useNumbers) poolSize += excludeAmbiguous ? 8 : 10;
    if (useSymbols) poolSize += 25;
    if (poolSize === 0 || !password) return 0;
    return Math.round(password.length * Math.log2(poolSize));
  }, [password, useUpper, useLower, useNumbers, useSymbols, excludeAmbiguous]);

  const strengthLabel =
    entropyBits >= 95
      ? 'Very Strong (Cryptographic Grade)'
      : entropyBits >= 65
      ? 'Strong'
      : entropyBits >= 45
      ? 'Moderate'
      : 'Weak';

  return (
    <div>
      <WorkspaceToolbar
        onLoadSample={() => {
          setLength(20);
          setUseUpper(true);
          setUseLower(true);
          setUseNumbers(true);
          setUseSymbols(true);
          generatePassword();
        }}
        onClear={() => setPassword('')}
        copyText={password}
        copyLabel="Copy Password"
        extraActions={
          <button
            type="button"
            onClick={generatePassword}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-800 dark:text-slate-100 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Regenerate</span>
          </button>
        }
      />

      <div className="p-4 rounded-xl bg-slate-900 text-white font-mono text-lg sm:text-xl break-all tracking-wider flex items-center justify-between gap-4 mb-5">
        <span>{password || 'Select at least one character set below'}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 space-y-4">
          <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
            <div className="flex items-center justify-between text-xs font-semibold mb-2">
              <span>Password Length</span>
              <span className="font-mono text-blue-600 dark:text-blue-400 tabular-nums">
                {length} characters
              </span>
            </div>
            <input
              type="range"
              min={6}
              max={64}
              value={length}
              onChange={(e) => setLength(Number(e.target.value))}
              className="w-full"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <label className="flex items-center gap-2 p-3 rounded-lg border border-slate-200 dark:border-slate-800 cursor-pointer">
              <input
                type="checkbox"
                checked={useUpper}
                onChange={(e) => setUseUpper(e.target.checked)}
              />
              <span>Uppercase Letters (A–Z)</span>
            </label>
            <label className="flex items-center gap-2 p-3 rounded-lg border border-slate-200 dark:border-slate-800 cursor-pointer">
              <input
                type="checkbox"
                checked={useLower}
                onChange={(e) => setUseLower(e.target.checked)}
              />
              <span>Lowercase Letters (a–z)</span>
            </label>
            <label className="flex items-center gap-2 p-3 rounded-lg border border-slate-200 dark:border-slate-800 cursor-pointer">
              <input
                type="checkbox"
                checked={useNumbers}
                onChange={(e) => setUseNumbers(e.target.checked)}
              />
              <span>Numbers (0–9)</span>
            </label>
            <label className="flex items-center gap-2 p-3 rounded-lg border border-slate-200 dark:border-slate-800 cursor-pointer">
              <input
                type="checkbox"
                checked={useSymbols}
                onChange={(e) => setUseSymbols(e.target.checked)}
              />
              <span>Special Symbols (!@#$%^&amp;*)</span>
            </label>
            <label className="sm:col-span-2 flex items-center gap-2 p-3 rounded-lg border border-slate-200 dark:border-slate-800 cursor-pointer">
              <input
                type="checkbox"
                checked={excludeAmbiguous}
                onChange={(e) => setExcludeAmbiguous(e.target.checked)}
              />
              <span>Exclude similar/ambiguous characters (I, l, 1, O, o, 0)</span>
            </label>
          </div>
        </div>

        <div className="lg:col-span-5 p-5 rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 flex flex-col justify-between font-mono tabular-nums">
          <div>
            <div className="text-xs font-sans text-slate-500">Estimated Entropy</div>
            <div className="text-3xl font-bold text-blue-600 dark:text-blue-400 mt-1">
              {entropyBits} bits
            </div>
            <div className="text-xs font-sans font-semibold text-emerald-600 dark:text-emerald-400 mt-2">
              Strength: {strengthLabel}
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-200 dark:border-slate-800 text-xs font-sans text-slate-500">
            Generated locally via <code>window.crypto.getRandomValues()</code> CSPRNG. Never transmitted over the network.
          </div>
        </div>
      </div>
    </div>
  );
};

// 3. JSON Formatter & Validator (/json-formatter)
export const JsonFormatterTool: React.FC = () => {
  const [input, setInput] = useState('');
  const [indent, setIndent] = useState<'2' | '4' | 'minify'>('2');
  const [sortKeys, setSortKeys] = useState(false);

  const result = useMemo(() => {
    if (!input.trim()) {
      return { output: '', valid: true, error: null, keyCount: 0 };
    }
    try {
      const parsed = JSON.parse(input);
      let keyCount = 0;

      const transformObj = (val: unknown): unknown => {
        if (Array.isArray(val)) {
          return val.map(transformObj);
        }
        if (val !== null && typeof val === 'object') {
          const entries = Object.entries(val as Record<string, unknown>);
          keyCount += entries.length;
          if (sortKeys) {
            entries.sort(([a], [b]) => a.localeCompare(b));
          }
          const next: Record<string, unknown> = {};
          for (const [k, v] of entries) {
            next[k] = transformObj(v);
          }
          return next;
        }
        return val;
      };

      const processed = transformObj(parsed);
      const space = indent === 'minify' ? 0 : Number(indent);
      const output = JSON.stringify(processed, null, space);
      return { output, valid: true, error: null, keyCount };
    } catch (e) {
      return {
        output: '',
        valid: false,
        error: e instanceof Error ? e.message : 'Invalid JSON syntax',
        keyCount: 0,
      };
    }
  }, [input, indent, sortKeys]);

  const loadSample = () => {
    setInput(
      `{"brand":"UtilBox","domain":"https://utilbox.fsite.workers.dev/","totalTools":50,"clientSideOnly":true,"categories":["text-tools","creator-tools","calculators","pdf-image-tools","developer-tools"]}`
    );
  };

  return (
    <div>
      <WorkspaceToolbar
        onLoadSample={loadSample}
        onClear={() => setInput('')}
        copyText={result.output}
        copyLabel={indent === 'minify' ? 'Copy Minified JSON' : 'Copy Formatted JSON'}
      />

      <div className="flex flex-wrap items-center gap-4 mb-4 p-3 rounded-lg bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 text-xs">
        <div className="flex items-center gap-2">
          <span className="font-semibold">Format Mode:</span>
          <select
            value={indent}
            onChange={(e) => setIndent(e.target.value as '2' | '4' | 'minify')}
            className="px-2.5 py-1.5 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900"
          >
            <option value="2">Beautify (2 Spaces)</option>
            <option value="4">Beautify (4 Spaces)</option>
            <option value="minify">Minify (Single Line)</option>
          </select>
        </div>

        <label className="inline-flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={sortKeys}
            onChange={(e) => setSortKeys(e.target.checked)}
          />
          <span>Sort object keys alphabetically</span>
        </label>

        <div className="ml-auto font-mono tabular-nums">
          {!input.trim() ? (
            <span className="text-slate-400">Waiting for JSON input</span>
          ) : result.valid ? (
            <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
              Valid JSON ({result.keyCount} keys)
            </span>
          ) : (
            <span className="text-rose-600 dark:text-rose-400 font-semibold">
              Syntax Error: {result.error}
            </span>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
            Raw JSON Input
          </label>
          <textarea
            rows={11}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder='Paste unformatted or minified JSON here (e.g. {"status": "ok"})...'
            className="w-full p-3.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 text-xs font-mono focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
            Formatted &amp; Validated Output
          </label>
          <textarea
            rows={11}
            readOnly
            value={result.valid ? result.output : `JSON Parse Error:\n${result.error}`}
            placeholder="Formatted JSON output will appear here..."
            className={`w-full p-3.5 rounded-lg border text-xs font-mono focus:outline-none ${
              !result.valid && input.trim()
                ? 'border-rose-300 dark:border-rose-800 bg-rose-50/40 dark:bg-rose-950/20 text-rose-700 dark:text-rose-300'
                : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100'
            }`}
          />
        </div>
      </div>
    </div>
  );
};

// 4. Base64 Encoder & Decoder (/base64-converter)
export const Base64ConverterTool: React.FC = () => {
  const [input, setInput] = useState('');
  const [direction, setDirection] = useState<'encode' | 'decode'>('encode');
  const [urlSafe, setUrlSafe] = useState(false);

  const result = useMemo(() => {
    if (!input) return { output: '', error: null };

    if (direction === 'encode') {
      try {
        const bytes = new TextEncoder().encode(input);
        let binary = '';
        for (let i = 0; i < bytes.byteLength; i++) {
          binary += String.fromCharCode(bytes[i]);
        }
        let encoded = btoa(binary);
        if (urlSafe) {
          encoded = encoded.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
        }
        return { output: encoded, error: null };
      } catch (e) {
        return { output: '', error: e instanceof Error ? e.message : 'Encoding failed' };
      }
    } else {
      try {
        let normalized = input.trim().replace(/-/g, '+').replace(/_/g, '/');
        while (normalized.length % 4 !== 0) {
          normalized += '=';
        }
        const binary = atob(normalized);
        const bytes = new Uint8Array(binary.length);
        for (let i = 0; i < binary.length; i++) {
          bytes[i] = binary.charCodeAt(i);
        }
        const decoded = new TextDecoder('utf-8', { fatal: true }).decode(bytes);
        return { output: decoded, error: null };
      } catch {
        return {
          output: '',
          error: 'Invalid Base64 string. Ensure input contains valid Base64 characters.',
        };
      }
    }
  }, [input, direction, urlSafe]);

  return (
    <div>
      <WorkspaceToolbar
        onLoadSample={() => {
          if (direction === 'encode') {
            setInput('UtilBox — 50 Client-Side Browser Tools Running 100% Locally!');
          } else {
            setInput('VXRpbEJveCDigJQgNTAgQ2xpZW50LVNpZGUgQnJvd3NlciBUb29scyBSdW5uaW5nIDEwMCUgTG9jYWxseSE=');
          }
        }}
        onClear={() => setInput('')}
        copyText={result.output}
        copyLabel={direction === 'encode' ? 'Copy Base64 String' : 'Copy Decoded Text'}
      />

      <div className="flex flex-wrap items-center justify-between gap-4 mb-4 p-3 rounded-lg bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 text-xs">
        <div className="inline-flex p-0.5 rounded-lg bg-slate-200/80 dark:bg-slate-800">
          <button
            type="button"
            onClick={() => setDirection('encode')}
            className={`px-3.5 py-1.5 rounded-md font-semibold cursor-pointer ${
              direction === 'encode'
                ? 'bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-2xs'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            Encode (UTF-8 → Base64)
          </button>
          <button
            type="button"
            onClick={() => setDirection('decode')}
            className={`px-3.5 py-1.5 rounded-md font-semibold cursor-pointer ${
              direction === 'decode'
                ? 'bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-2xs'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            Decode (Base64 → UTF-8)
          </button>
        </div>

        {direction === 'encode' && (
          <label className="inline-flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={urlSafe}
              onChange={(e) => setUrlSafe(e.target.checked)}
            />
            <span>URL-Safe Base64 (replace +/ with -_ and strip = padding)</span>
          </label>
        )}

        {result.error && (
          <span className="text-rose-600 dark:text-rose-400 font-semibold">
            {result.error}
          </span>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
            {direction === 'encode' ? 'Plain UTF-8 Text to Encode' : 'Base64 String to Decode'}
          </label>
          <textarea
            rows={8}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={
              direction === 'encode'
                ? 'Type or paste UTF-8 text (including emojis or non-Latin scripts)...'
                : 'Paste Base64 encoded string here...'
            }
            className="w-full p-3.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
            {direction === 'encode' ? 'Base64 Encoded Output' : 'Decoded UTF-8 Text Output'}
          </label>
          <textarea
            rows={8}
            readOnly
            value={result.error ? result.error : result.output}
            placeholder="Converted output will appear here..."
            className="w-full p-3.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-sm font-mono focus:outline-none"
          />
        </div>
      </div>
    </div>
  );
};
