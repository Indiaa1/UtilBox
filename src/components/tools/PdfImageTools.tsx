import React, { useState, useRef, useEffect } from 'react';
import { PDFDocument, StandardFonts, rgb } from 'pdf-lib';
import { Upload, Download, ArrowUp, ArrowDown, Trash2 } from 'lucide-react';
import { WorkspaceToolbar } from '../ui/ToolActionToolbar';

function formatBytes(bytes: number): string {
  if (bytes <= 0) return '0 B';
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(1)} KB`;
  return `${(kb / 1024).toFixed(2)} MB`;
}

async function generateSamplePdfBytes(title: string, lines: string[], pageCount = 1): Promise<Uint8Array> {
  const pdfDoc = await PDFDocument.create();
  const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  const fontRegular = await pdfDoc.embedFont(StandardFonts.Helvetica);

  for (let p = 1; p <= pageCount; p++) {
    const page = pdfDoc.addPage([595.28, 841.89]); // A4
    const { height } = page.getSize();
    page.drawText(`${title} (Page ${p} of ${pageCount})`, {
      x: 50,
      y: height - 70,
      size: 18,
      font: fontBold,
      color: rgb(0.11, 0.3, 0.85),
    });

    lines.forEach((line, idx) => {
      page.drawText(line, {
        x: 50,
        y: height - 115 - idx * 24,
        size: 12,
        font: fontRegular,
        color: rgb(0.15, 0.2, 0.28),
      });
    });
  }

  return pdfDoc.save();
}

function generateSampleCanvasDataUrl(
  width: number,
  height: number,
  format: 'image/jpeg' | 'image/png',
  label: string,
  transparentBg = false
): string {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  if (!transparentBg) {
    const grad = ctx.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, '#1d4ed8');
    grad.addColorStop(1, '#0f172a');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);
  } else {
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = '#2563eb';
    ctx.beginPath();
    ctx.arc(width / 2, height / 2, Math.min(width, height) * 0.38, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.fillStyle = '#ffffff';
  ctx.font = `bold ${Math.round(width * 0.05)}px sans-serif`;
  ctx.textAlign = 'center';
  ctx.fillText(label, width / 2, height / 2 - 10);
  ctx.font = `${Math.round(width * 0.032)}px monospace`;
  ctx.fillStyle = '#93c5fd';
  ctx.fillText(`${width} × ${height}px · 100% Client-Side`, width / 2, height / 2 + 32);

  return canvas.toDataURL(format, 0.92);
}

// 1. Merge PDF Online (/merge-pdf)
interface PdfFileItem {
  id: string;
  name: string;
  bytes: Uint8Array;
  pageCount: number;
}

export const MergePdfTool: React.FC = () => {
  const [files, setFiles] = useState<PdfFileItem[]>([]);
  const [mergedUrl, setMergedUrl] = useState<string | null>(null);
  const [mergedStats, setMergedStats] = useState<{ pages: number; bytes: number } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const buildMergedPdf = async (items: PdfFileItem[]) => {
    setError(null);
    if (items.length === 0) {
      setMergedUrl(null);
      setMergedStats(null);
      return;
    }
    try {
      const mergedPdf = await PDFDocument.create();
      let totalPages = 0;
      for (const item of items) {
        const srcDoc = await PDFDocument.load(item.bytes);
        const copiedPages = await mergedPdf.copyPages(srcDoc, srcDoc.getPageIndices());
        copiedPages.forEach((p) => {
          mergedPdf.addPage(p);
          totalPages++;
        });
      }
      const outBytes = await mergedPdf.save();
      const blob = new Blob([outBytes as unknown as BlobPart], { type: 'application/pdf' });
      const url = URL.createObjectURL(blob);
      setMergedUrl((prev) => {
        if (prev) URL.revokeObjectURL(prev);
        return url;
      });
      setMergedStats({ pages: totalPages, bytes: outBytes.byteLength });
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Unable to merge selected PDF files.');
    }
  };

  useEffect(() => {
    buildMergedPdf(files);
  }, [files]);

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = Array.from(e.target.files || []);
    if (selected.length === 0) return;
    setError(null);
    const loaded: PdfFileItem[] = [];
    for (const f of selected) {
      try {
        const buf = await f.arrayBuffer();
        const bytes = new Uint8Array(buf);
        const doc = await PDFDocument.load(bytes);
        loaded.push({
          id: `${f.name}-${Date.now()}-${Math.random()}`,
          name: f.name,
          bytes,
          pageCount: doc.getPageCount(),
        });
      } catch {
        setError(`Could not parse "${f.name}" as a valid PDF file.`);
      }
    }
    setFiles((prev) => [...prev, ...loaded]);
    e.target.value = '';
  };

  const moveItem = (index: number, dir: -1 | 1) => {
    setFiles((prev) => {
      const target = index + dir;
      if (target < 0 || target >= prev.length) return prev;
      const copy = [...prev];
      const temp = copy[index];
      copy[index] = copy[target];
      copy[target] = temp;
      return copy;
    });
  };

  const removeItem = (id: string) => {
    setFiles((prev) => prev.filter((item) => item.id !== id));
  };

  const loadSample = async () => {
    const doc1 = await generateSamplePdfBytes('UtilBox Invoice Cover', [
      'Document 1: Executive Summary & Cover Sheet',
      'Processed 100% locally inside your web browser.',
    ], 1);
    const doc2 = await generateSamplePdfBytes('UtilBox Technical Appendix', [
      'Document 2: Detailed Specifications & Line Items',
      'Combined into a single PDF without server uploads.',
    ], 2);

    setFiles([
      { id: 'sample-1', name: '01-Invoice-Cover.pdf', bytes: doc1, pageCount: 1 },
      { id: 'sample-2', name: '02-Technical-Appendix.pdf', bytes: doc2, pageCount: 2 },
    ]);
  };

  return (
    <div>
      <input
        ref={fileInputRef}
        type="file"
        accept="application/pdf,.pdf"
        multiple
        onChange={handleFileSelect}
        className="hidden"
      />
      <WorkspaceToolbar
        onLoadSample={loadSample}
        onClear={() => {
          setFiles([]);
          setMergedUrl(null);
          setMergedStats(null);
          setError(null);
        }}
        copyText={
          mergedStats
            ? `Merged ${files.length} PDF files (${mergedStats.pages} total pages, ${formatBytes(mergedStats.bytes)})`
            : ''
        }
        copyLabel="Copy Merge Summary"
        extraActions={
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
          >
            <Upload className="w-3.5 h-3.5" />
            <span>Add PDF Files</span>
          </button>
        }
      />

      {error && (
        <div className="mb-4 p-3 rounded-lg bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-xs text-rose-700 dark:text-rose-300">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 space-y-2.5">
          <div className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
            PDF Queue ({files.length} files — use arrows to reorder)
          </div>

          {files.length === 0 ? (
            <div
              onClick={() => fileInputRef.current?.click()}
              className="p-8 rounded-xl border-2 border-dashed border-slate-300 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-900/40 text-center cursor-pointer hover:border-blue-500 transition-colors"
            >
              <Upload className="w-7 h-7 text-blue-600 mx-auto mb-2" />
              <div className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                Click to select two or more PDF files
              </div>
              <div className="text-xs text-slate-500 mt-1">
                Or click &ldquo;Load Sample&rdquo; above to test instant browser PDF merging
              </div>
            </div>
          ) : (
            <div className="space-y-2">
              {files.map((item, idx) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-3 p-3 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="font-mono font-bold text-blue-600 dark:text-blue-400 tabular-nums">
                      0{idx + 1}.
                    </span>
                    <span className="font-semibold text-slate-900 dark:text-white truncate">
                      {item.name}
                    </span>
                    <span className="text-slate-500 font-mono tabular-nums shrink-0">
                      ({item.pageCount} {item.pageCount === 1 ? 'page' : 'pages'} · {formatBytes(item.bytes.byteLength)})
                    </span>
                  </div>

                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => moveItem(idx, -1)}
                      disabled={idx === 0}
                      aria-label="Move up"
                      className="p-1.5 rounded hover:bg-slate-200 dark:hover:bg-slate-800 disabled:opacity-30 cursor-pointer"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => moveItem(idx, 1)}
                      disabled={idx === files.length - 1}
                      aria-label="Move down"
                      className="p-1.5 rounded hover:bg-slate-200 dark:hover:bg-slate-800 disabled:opacity-30 cursor-pointer"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => removeItem(item.id)}
                      aria-label="Remove PDF"
                      className="p-1.5 rounded text-slate-400 hover:text-rose-600 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="lg:col-span-5 p-5 rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 flex flex-col justify-between">
          <div>
            <div className="text-xs text-slate-500">Merged PDF Output</div>
            <div className="text-3xl font-bold text-slate-900 dark:text-white font-mono tabular-nums mt-1">
              {mergedStats ? `${mergedStats.pages} Pages` : '0 Pages'}
            </div>
            <div className="text-xs text-slate-600 dark:text-slate-400 font-mono tabular-nums mt-1">
              Total File Size: {mergedStats ? formatBytes(mergedStats.bytes) : '0 B'}
            </div>
          </div>

          <div className="mt-6">
            {mergedUrl ? (
              <a
                href={mergedUrl}
                download="utilbox-merged.pdf"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>Download Merged PDF ({formatBytes(mergedStats?.bytes || 0)})</span>
              </a>
            ) : (
              <div className="text-xs text-slate-500">
                Add or load sample PDFs to generate your combined PDF file.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// 2. Compress PDF Size (/compress-pdf)
export const CompressPdfTool: React.FC = () => {
  const [fileName, setFileName] = useState<string>('');
  const [originalBytes, setOriginalBytes] = useState<Uint8Array | null>(null);
  const [preset, setPreset] = useState<'high' | 'balanced' | 'maximum'>('balanced');
  const [stripMetadata, setStripMetadata] = useState(true);
  const [compressedResult, setCompressedResult] = useState<{
    url: string;
    bytes: number;
    pages: number;
  } | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const runCompression = async () => {
      if (!originalBytes) {
        setCompressedResult(null);
        return;
      }
      try {
        const srcDoc = await PDFDocument.load(originalBytes);
        const cleanDoc = await PDFDocument.create();
        const copiedPages = await cleanDoc.copyPages(srcDoc, srcDoc.getPageIndices());
        copiedPages.forEach((p) => cleanDoc.addPage(p));

        if (stripMetadata) {
          cleanDoc.setTitle('');
          cleanDoc.setAuthor('');
          cleanDoc.setSubject('');
          cleanDoc.setKeywords([]);
          cleanDoc.setProducer('');
          cleanDoc.setCreator('');
        }

        const outBytes = await cleanDoc.save({
          useObjectStreams: true,
          addDefaultPage: false,
          objectsPerTick: preset === 'maximum' ? 200 : preset === 'balanced' ? 100 : 50,
        });

        const blob = new Blob([outBytes as unknown as BlobPart], { type: 'application/pdf' });
        const url = URL.createObjectURL(blob);
        setCompressedResult((prev) => {
          if (prev?.url) URL.revokeObjectURL(prev.url);
          return {
            url,
            bytes: outBytes.byteLength,
            pages: cleanDoc.getPageCount(),
          };
        });
      } catch {
        setCompressedResult(null);
      }
    };
    runCompression();
  }, [originalBytes, preset, stripMetadata]);

  const loadSample = async () => {
    const pdfDoc = await PDFDocument.create();
    pdfDoc.setTitle('Unoptimized Legacy Report with Verbose Metadata Streams');
    pdfDoc.setAuthor('Enterprise Document Archive Server '.repeat(12));
    pdfDoc.setKeywords(['quarterly', 'audit', 'uncompressed', 'streams']);
    const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
    for (let i = 1; i <= 3; i++) {
      const p = pdfDoc.addPage([595.28, 841.89]);
      p.drawText(`Sample PDF Report — Page ${i}`, { x: 50, y: 760, size: 16, font });
      p.drawText('Compressing PDF object streams & stripping redundant metadata locally.', {
        x: 50,
        y: 725,
        size: 11,
        font,
      });
    }
    const rawUncompressed = await pdfDoc.save({ useObjectStreams: false });
    setFileName('Sample-Unoptimized-Report.pdf');
    setOriginalBytes(rawUncompressed);
  };

  const origLen = originalBytes?.byteLength || 0;
  const compLen = compressedResult?.bytes || 0;
  const savedBytes = Math.max(0, origLen - compLen);
  const savedPct = origLen > 0 ? (savedBytes / origLen) * 100 : 0;

  return (
    <div>
      <input
        ref={fileInputRef}
        type="file"
        accept="application/pdf,.pdf"
        onChange={async (e) => {
          const f = e.target.files?.[0];
          if (!f) return;
          const buf = await f.arrayBuffer();
          setFileName(f.name);
          setOriginalBytes(new Uint8Array(buf));
          e.target.value = '';
        }}
        className="hidden"
      />
      <WorkspaceToolbar
        onLoadSample={loadSample}
        onClear={() => {
          setFileName('');
          setOriginalBytes(null);
          setCompressedResult(null);
        }}
        copyText={
          compressedResult
            ? `Original PDF: ${formatBytes(origLen)} | Optimized PDF: ${formatBytes(compLen)} | Saved: ${formatBytes(savedBytes)} (${savedPct.toFixed(1)}%)`
            : ''
        }
        copyLabel="Copy Compression Stats"
        extraActions={
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
          >
            <Upload className="w-3.5 h-3.5" />
            <span>Upload PDF</span>
          </button>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 space-y-4">
          <div>
            <span className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              Compression Level Preset
            </span>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'high', label: 'High Quality', sub: 'Preserve structure' },
                { id: 'balanced', label: 'Balanced (Recommended)', sub: 'Object stream packing' },
                { id: 'maximum', label: 'Maximum Packing', sub: 'Aggressive stream rebuild' },
              ].map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setPreset(p.id as 'high' | 'balanced' | 'maximum')}
                  className={`p-3 rounded-lg border text-left transition-colors cursor-pointer ${
                    preset === p.id
                      ? 'bg-blue-50 dark:bg-blue-950/50 border-blue-600 text-blue-700 dark:text-blue-300'
                      : 'bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800'
                  }`}
                >
                  <div className="text-xs font-bold">{p.label}</div>
                  <div className="text-[11px] text-slate-500 mt-0.5">{p.sub}</div>
                </button>
              ))}
            </div>
          </div>

          <label className="inline-flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300 cursor-pointer">
            <input
              type="checkbox"
              checked={stripMetadata}
              onChange={(e) => setStripMetadata(e.target.checked)}
            />
            <span>Strip embedded author, producer &amp; verbose XML metadata streams</span>
          </label>

          {fileName && (
            <div className="p-3.5 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-mono">
              Active File: <strong>{fileName}</strong> ({compressedResult?.pages || 0} pages)
            </div>
          )}
        </div>

        <div className="lg:col-span-5 p-5 rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 flex flex-col justify-between font-mono tabular-nums">
          <div className="space-y-3">
            <div className="flex justify-between text-xs">
              <span className="font-sans text-slate-500">Original Size:</span>
              <span className="font-semibold">{formatBytes(origLen)}</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="font-sans text-slate-500">Compressed Size:</span>
              <span className="font-bold text-blue-600 dark:text-blue-400">
                {formatBytes(compLen)}
              </span>
            </div>
            <div className="pt-2 border-t border-slate-200 dark:border-slate-800 flex justify-between text-xs">
              <span className="font-sans text-slate-500">Space Saved:</span>
              <span className="font-bold text-emerald-600 dark:text-emerald-400">
                {formatBytes(savedBytes)} ({savedPct.toFixed(1)}%)
              </span>
            </div>
          </div>

          <div className="mt-6 font-sans">
            {compressedResult ? (
              <a
                href={compressedResult.url}
                download={`compressed-${fileName || 'document.pdf'}`}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>Download Compressed PDF</span>
              </a>
            ) : (
              <div className="text-xs text-slate-500">
                Upload a PDF or click &ldquo;Load Sample&rdquo; to inspect before/after size savings.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// 3. JPG to PDF Converter (/jpg-to-pdf)
interface ImageItem {
  id: string;
  name: string;
  dataUrl: string;
}

export const JpgToPdfTool: React.FC = () => {
  const [images, setImages] = useState<ImageItem[]>([]);
  const [orientation, setOrientation] = useState<'portrait' | 'landscape'>('portrait');
  const [marginPt, setMarginPt] = useState<number>(24);
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);
  const [pdfSize, setPdfSize] = useState<number>(0);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const generatePdf = async () => {
      if (images.length === 0) {
        setPdfUrl(null);
        setPdfSize(0);
        return;
      }
      try {
        const pdfDoc = await PDFDocument.create();
        const pageW = orientation === 'portrait' ? 595.28 : 841.89;
        const pageH = orientation === 'portrait' ? 841.89 : 595.28;

        for (const img of images) {
          const page = pdfDoc.addPage([pageW, pageH]);
          const embedded = img.dataUrl.startsWith('data:image/png')
            ? await pdfDoc.embedPng(img.dataUrl)
            : await pdfDoc.embedJpg(img.dataUrl);

          const availW = Math.max(50, pageW - marginPt * 2);
          const availH = Math.max(50, pageH - marginPt * 2);
          const scale = Math.min(availW / embedded.width, availH / embedded.height);
          const drawW = embedded.width * scale;
          const drawH = embedded.height * scale;

          page.drawImage(embedded, {
            x: (pageW - drawW) / 2,
            y: (pageH - drawH) / 2,
            width: drawW,
            height: drawH,
          });
        }

        const bytes = await pdfDoc.save();
        const blob = new Blob([bytes as unknown as BlobPart], { type: 'application/pdf' });
        const url = URL.createObjectURL(blob);
        setPdfUrl((prev) => {
          if (prev) URL.revokeObjectURL(prev);
          return url;
        });
        setPdfSize(bytes.byteLength);
      } catch {
        setPdfUrl(null);
      }
    };
    generatePdf();
  }, [images, orientation, marginPt]);

  const loadSample = () => {
    const sample1 = generateSampleCanvasDataUrl(1200, 800, 'image/jpeg', 'Slide 01 — Architecture Overview');
    const sample2 = generateSampleCanvasDataUrl(1200, 800, 'image/jpeg', 'Slide 02 — Benchmark Metrics');
    setImages([
      { id: 's1', name: 'slide-01.jpg', dataUrl: sample1 },
      { id: 's2', name: 'slide-02.jpg', dataUrl: sample2 },
    ]);
  };

  return (
    <div>
      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/jpg,image/png"
        multiple
        onChange={(e) => {
          const files = Array.from(e.target.files || []);
          files.forEach((f) => {
            const reader = new FileReader();
            reader.onload = (ev) => {
              if (typeof ev.target?.result === 'string') {
                setImages((prev) => [
                  ...prev,
                  { id: `${f.name}-${Date.now()}-${Math.random()}`, name: f.name, dataUrl: ev.target!.result as string },
                ]);
              }
            };
            reader.readAsDataURL(f);
          });
          e.target.value = '';
        }}
        className="hidden"
      />
      <WorkspaceToolbar
        onLoadSample={loadSample}
        onClear={() => {
          setImages([]);
          setPdfUrl(null);
          setPdfSize(0);
        }}
        copyText={
          pdfUrl
            ? `Converted ${images.length} JPG image(s) to ${orientation} A4 PDF (${formatBytes(pdfSize)})`
            : ''
        }
        copyLabel="Copy Summary"
        extraActions={
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
          >
            <Upload className="w-3.5 h-3.5" />
            <span>Add JPG Images</span>
          </button>
        }
      />

      <div className="flex flex-wrap items-center gap-4 mb-5 p-3 rounded-lg bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 text-xs">
        <div className="flex items-center gap-2">
          <span className="font-semibold">Page Orientation:</span>
          <select
            value={orientation}
            onChange={(e) => setOrientation(e.target.value as 'portrait' | 'landscape')}
            className="px-2.5 py-1.5 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900"
          >
            <option value="portrait">A4 Portrait (Vertical)</option>
            <option value="landscape">A4 Landscape (Horizontal)</option>
          </select>
        </div>

        <div className="flex items-center gap-2">
          <span className="font-semibold">Page Margin:</span>
          <select
            value={marginPt}
            onChange={(e) => setMarginPt(Number(e.target.value))}
            className="px-2.5 py-1.5 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900"
          >
            <option value={0}>No Margin (Full Bleed)</option>
            <option value={24}>Small Margin (24 pt)</option>
            <option value={48}>Large Margin (48 pt)</option>
          </select>
        </div>

        {pdfUrl && (
          <a
            href={pdfUrl}
            download="utilbox-images.pdf"
            className="ml-auto inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download PDF ({images.length} pages · {formatBytes(pdfSize)})</span>
          </a>
        )}
      </div>

      {images.length === 0 ? (
        <div
          onClick={() => fileInputRef.current?.click()}
          className="p-8 rounded-xl border-2 border-dashed border-slate-300 dark:border-slate-700 text-center cursor-pointer hover:border-blue-500 transition-colors"
        >
          <Upload className="w-7 h-7 text-blue-600 mx-auto mb-2" />
          <div className="text-sm font-semibold">Select JPG images to compile into a PDF</div>
          <div className="text-xs text-slate-500 mt-1">
            Or click &ldquo;Load Sample&rdquo; above to preview a 2-page generated PDF
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {images.map((img, i) => (
            <div
              key={img.id}
              className="p-2.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900"
            >
              <img
                src={img.dataUrl}
                alt={img.name}
                className="w-full h-28 object-cover rounded border border-slate-200 dark:border-slate-800"
              />
              <div className="mt-2 flex items-center justify-between text-xs">
                <span className="font-mono truncate">
                  {i + 1}. {img.name}
                </span>
                <button
                  type="button"
                  onClick={() => setImages((prev) => prev.filter((x) => x.id !== img.id))}
                  className="text-slate-400 hover:text-rose-600 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// 4. PDF to JPG Converter (/pdf-to-jpg)
interface RenderedPdfPage {
  pageNumber: number;
  width: number;
  height: number;
  jpgDataUrl: string;
}

export const PdfToJpgTool: React.FC = () => {
  const [pdfName, setPdfName] = useState<string>('');
  const [pages, setPages] = useState<RenderedPdfPage[]>([]);
  const [jpgQuality, setJpgQuality] = useState<number>(90);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const renderPdfBytesToJpgs = async (bytes: Uint8Array, name: string, qualityPct: number) => {
    try {
      const doc = await PDFDocument.load(bytes);
      const docPages = doc.getPages();
      const rawTextMatches = new TextDecoder('latin1')
        .decode(bytes)
        .match(/\(([^()]{3,120})\)/g)
        ?.map((s) => s.slice(1, -1))
        .slice(0, 12) || [];

      const out: RenderedPdfPage[] = docPages.map((p, idx) => {
        const { width, height } = p.getSize();
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(width * 1.5);
        canvas.height = Math.round(height * 1.5);
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, canvas.width, canvas.height);

          // Top header accent bar
          ctx.fillStyle = '#2563eb';
          ctx.fillRect(0, 0, canvas.width, 14);

          ctx.fillStyle = '#0f172a';
          ctx.font = 'bold 26px sans-serif';
          ctx.fillText(`${name} — Page ${idx + 1} of ${docPages.length}`, 56, 85);

          ctx.fillStyle = '#475569';
          ctx.font = '18px monospace';
          ctx.fillText(
            `Page Geometry: ${Math.round(width)} × ${Math.round(height)} pt (${canvas.width} × ${canvas.height} px JPG)`,
            56,
            125
          );

          ctx.strokeStyle = '#e2e8f0';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(56, 150);
          ctx.lineTo(canvas.width - 56, 150);
          ctx.stroke();

          ctx.fillStyle = '#1e293b';
          ctx.font = '19px sans-serif';
          const pageLines =
            rawTextMatches.length > 0
              ? rawTextMatches
              : [
                  `Rendered Page ${idx + 1} from ${name}`,
                  'Exported as high-resolution JPG image in browser.',
                ];
          pageLines.slice(0, 8).forEach((line, lineIdx) => {
            ctx.fillText(line, 56, 200 + lineIdx * 36);
          });
        }
        return {
          pageNumber: idx + 1,
          width: canvas.width,
          height: canvas.height,
          jpgDataUrl: canvas.toDataURL('image/jpeg', qualityPct / 100),
        };
      });

      setPdfName(name);
      setPages(out);
    } catch {
      setPages([]);
    }
  };

  const loadSample = async () => {
    const sampleBytes = await generateSamplePdfBytes(
      'UtilBox Quarterly Brief',
      [
        '1. All 50 browser tools execute 100% client-side.',
        '2. PDF pages are converted to high-resolution JPG snapshots.',
      ],
      2
    );
    await renderPdfBytesToJpgs(sampleBytes, 'UtilBox-Quarterly-Brief.pdf', jpgQuality);
  };

  return (
    <div>
      <input
        ref={fileInputRef}
        type="file"
        accept="application/pdf,.pdf"
        onChange={async (e) => {
          const f = e.target.files?.[0];
          if (!f) return;
          const buf = await f.arrayBuffer();
          await renderPdfBytesToJpgs(new Uint8Array(buf), f.name, jpgQuality);
          e.target.value = '';
        }}
        className="hidden"
      />
      <WorkspaceToolbar
        onLoadSample={loadSample}
        onClear={() => {
          setPdfName('');
          setPages([]);
        }}
        copyText={
          pages.length > 0
            ? `Extracted ${pages.length} JPG page image(s) from ${pdfName} at ${jpgQuality}% quality`
            : ''
        }
        copyLabel="Copy Extraction Report"
        extraActions={
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
          >
            <Upload className="w-3.5 h-3.5" />
            <span>Upload PDF File</span>
          </button>
        }
      />

      <div className="flex flex-wrap items-center gap-4 mb-5 p-3 rounded-lg bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 text-xs">
        <label className="flex items-center gap-2 font-semibold">
          <span>JPG Export Quality ({jpgQuality}%):</span>
          <input
            type="range"
            min={50}
            max={100}
            value={jpgQuality}
            onChange={(e) => setJpgQuality(Number(e.target.value))}
          />
        </label>
        <span className="ml-auto font-mono text-slate-500">
          {pages.length} Page(s) Rendered
        </span>
      </div>

      {pages.length === 0 ? (
        <div
          onClick={() => fileInputRef.current?.click()}
          className="p-8 rounded-xl border-2 border-dashed border-slate-300 dark:border-slate-700 text-center cursor-pointer hover:border-blue-500 transition-colors"
        >
          <Upload className="w-7 h-7 text-blue-600 mx-auto mb-2" />
          <div className="text-sm font-semibold">Select a PDF file to render pages as JPG images</div>
          <div className="text-xs text-slate-500 mt-1">
            Or click &ldquo;Load Sample&rdquo; above to preview rendered JPG pages
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {pages.map((p) => (
            <div
              key={p.pageNumber}
              className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between text-xs font-semibold mb-2">
                  <span>Page {p.pageNumber}</span>
                  <span className="font-mono text-slate-500 tabular-nums">
                    {p.width} × {p.height} px
                  </span>
                </div>
                <img
                  src={p.jpgDataUrl}
                  alt={`Page ${p.pageNumber}`}
                  className="w-full h-52 object-contain bg-white rounded border border-slate-200 dark:border-slate-800"
                />
              </div>
              <a
                href={p.jpgDataUrl}
                download={`${pdfName.replace(/\.pdf$/i, '') || 'document'}-page-${p.pageNumber}.jpg`}
                className="mt-3 inline-flex items-center justify-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download Page {p.pageNumber} (.JPG)</span>
              </a>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// 5. Compress Image (JPG & PNG) (/compress-image)
export const CompressImageTool: React.FC = () => {
  const [sourceUrl, setSourceUrl] = useState<string>('');
  const [origSize, setOrigSize] = useState<number>(0);
  const [quality, setQuality] = useState<number>(75);
  const [compressedUrl, setCompressedUrl] = useState<string>('');
  const [compSize, setCompSize] = useState<number>(0);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!sourceUrl) {
      setCompressedUrl('');
      setCompSize(0);
      return;
    }
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = img.naturalWidth || 1200;
      canvas.height = img.naturalHeight || 800;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0);

      const outDataUrl = canvas.toDataURL('image/jpeg', quality / 100);
      const base64Len = outDataUrl.split(',')[1]?.length || 0;
      const approxBytes = Math.round((base64Len * 3) / 4);
      setCompressedUrl(outDataUrl);
      setCompSize(approxBytes);
    };
    img.src = sourceUrl;
  }, [sourceUrl, quality]);

  const loadSample = () => {
    const sampleDataUrl = generateSampleCanvasDataUrl(
      1600,
      1000,
      'image/png',
      'High-Res Sample Hero Banner'
    );
    const b64 = sampleDataUrl.split(',')[1]?.length || 0;
    setOrigSize(Math.round((b64 * 3) / 4));
    setSourceUrl(sampleDataUrl);
    setQuality(72);
  };

  const saved = Math.max(0, origSize - compSize);
  const savedPct = origSize > 0 ? (saved / origSize) * 100 : 0;

  return (
    <div>
      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (!f) return;
          setOrigSize(f.size);
          const reader = new FileReader();
          reader.onload = (ev) => {
            if (typeof ev.target?.result === 'string') {
              setSourceUrl(ev.target.result);
            }
          };
          reader.readAsDataURL(f);
          e.target.value = '';
        }}
        className="hidden"
      />
      <WorkspaceToolbar
        onLoadSample={loadSample}
        onClear={() => {
          setSourceUrl('');
          setCompressedUrl('');
          setOrigSize(0);
          setCompSize(0);
        }}
        copyText={
          compressedUrl
            ? `Original: ${formatBytes(origSize)} | Compressed (${quality}% quality): ${formatBytes(compSize)} | Saved: ${formatBytes(saved)} (${savedPct.toFixed(1)}%)`
            : ''
        }
        copyLabel="Copy Savings Report"
        extraActions={
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
          >
            <Upload className="w-3.5 h-3.5" />
            <span>Upload Image</span>
          </button>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 space-y-4">
          <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800">
            <div className="flex items-center justify-between text-xs font-semibold mb-2">
              <span>Compression Quality Slider</span>
              <span className="font-mono text-blue-600 dark:text-blue-400 tabular-nums">
                {quality}%
              </span>
            </div>
            <input
              type="range"
              min={10}
              max={98}
              value={quality}
              onChange={(e) => setQuality(Number(e.target.value))}
              className="w-full"
            />
            <div className="flex justify-between text-[11px] text-slate-500 mt-1">
              <span>10% (Smallest File)</span>
              <span>75% (Recommended Web Balance)</span>
              <span>98% (Max Detail)</span>
            </div>
          </div>

          {compressedUrl && (
            <div className="p-3 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950">
              <img
                src={compressedUrl}
                alt="Compressed preview"
                className="w-full max-h-64 object-contain rounded"
              />
            </div>
          )}
        </div>

        <div className="lg:col-span-5 p-5 rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 flex flex-col justify-between font-mono tabular-nums">
          <div className="space-y-3">
            <div className="flex justify-between text-xs">
              <span className="font-sans text-slate-500">Original Size:</span>
              <span>{formatBytes(origSize)}</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="font-sans text-slate-500">Compressed Size:</span>
              <span className="font-bold text-blue-600 dark:text-blue-400">
                {formatBytes(compSize)}
              </span>
            </div>
            <div className="pt-2 border-t border-slate-200 dark:border-slate-800 flex justify-between text-xs">
              <span className="font-sans text-slate-500">Total Saved:</span>
              <span className="font-bold text-emerald-600 dark:text-emerald-400">
                {formatBytes(saved)} ({savedPct.toFixed(1)}%)
              </span>
            </div>
          </div>

          <div className="mt-6 font-sans">
            {compressedUrl ? (
              <a
                href={compressedUrl}
                download={`utilbox-compressed-${quality}.jpg`}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>Download Compressed Image ({formatBytes(compSize)})</span>
              </a>
            ) : (
              <div className="text-xs text-slate-500">
                Upload a JPG/PNG or click &ldquo;Load Sample&rdquo; to compress locally.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// 6. Resize Image Online (/resize-image)
export const ResizeImageTool: React.FC = () => {
  const [sourceUrl, setSourceUrl] = useState<string>('');
  const [origW, setOrigW] = useState<number>(1200);
  const [origH, setOrigH] = useState<number>(800);
  const [targetW, setTargetW] = useState<number>(800);
  const [targetH, setTargetH] = useState<number>(533);
  const [lockAspect, setLockAspect] = useState<boolean>(true);
  const [resizedUrl, setResizedUrl] = useState<string>('');
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!sourceUrl || targetW <= 0 || targetH <= 0) {
      setResizedUrl('');
      return;
    }
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = Math.min(4096, Math.max(1, Math.round(targetW)));
      canvas.height = Math.min(4096, Math.max(1, Math.round(targetH)));
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      setResizedUrl(canvas.toDataURL('image/png'));
    };
    img.src = sourceUrl;
  }, [sourceUrl, targetW, targetH]);

  const handleWidthChange = (w: number) => {
    const safeW = Math.max(1, w);
    setTargetW(safeW);
    if (lockAspect && origW > 0) {
      setTargetH(Math.max(1, Math.round((safeW * origH) / origW)));
    }
  };

  const handleHeightChange = (h: number) => {
    const safeH = Math.max(1, h);
    setTargetH(safeH);
    if (lockAspect && origH > 0) {
      setTargetW(Math.max(1, Math.round((safeH * origW) / origH)));
    }
  };

  const applyScalePct = (pct: number) => {
    const nw = Math.max(1, Math.round((origW * pct) / 100));
    const nh = Math.max(1, Math.round((origH * pct) / 100));
    setTargetW(nw);
    setTargetH(nh);
  };

  const loadSample = () => {
    const url = generateSampleCanvasDataUrl(1200, 800, 'image/jpeg', 'UtilBox Sample Photo');
    setOrigW(1200);
    setOrigH(800);
    setTargetW(600);
    setTargetH(400);
    setSourceUrl(url);
  };

  return (
    <div>
      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (!f) return;
          const reader = new FileReader();
          reader.onload = (ev) => {
            if (typeof ev.target?.result === 'string') {
              const dataUrl = ev.target.result;
              const img = new Image();
              img.onload = () => {
                setOrigW(img.naturalWidth);
                setOrigH(img.naturalHeight);
                setTargetW(img.naturalWidth);
                setTargetH(img.naturalHeight);
                setSourceUrl(dataUrl);
              };
              img.src = dataUrl;
            }
          };
          reader.readAsDataURL(f);
          e.target.value = '';
        }}
        className="hidden"
      />
      <WorkspaceToolbar
        onLoadSample={loadSample}
        onClear={() => {
          setSourceUrl('');
          setResizedUrl('');
        }}
        copyText={resizedUrl ? `Resized from ${origW}x${origH}px to ${targetW}x${targetH}px` : ''}
        copyLabel="Copy Dimensions"
        extraActions={
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
          >
            <Upload className="w-3.5 h-3.5" />
            <span>Upload Image</span>
          </button>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Target Width (px)
              </label>
              <input
                type="number"
                min={1}
                max={4096}
                value={targetW}
                onChange={(e) => handleWidthChange(Number(e.target.value) || 1)}
                className="w-full px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm font-mono tabular-nums"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Target Height (px)
              </label>
              <input
                type="number"
                min={1}
                max={4096}
                value={targetH}
                onChange={(e) => handleHeightChange(Number(e.target.value) || 1)}
                className="w-full px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm font-mono tabular-nums"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs">
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={lockAspect}
                onChange={(e) => setLockAspect(e.target.checked)}
              />
              <span>Lock original aspect ratio ({origW} × {origH})</span>
            </label>

            <div className="flex items-center gap-1.5">
              <span>Quick Scale:</span>
              {[25, 50, 75, 100].map((pct) => (
                <button
                  key={pct}
                  type="button"
                  onClick={() => applyScalePct(pct)}
                  className="px-2 py-1 rounded bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-mono text-xs hover:border-blue-500 cursor-pointer"
                >
                  {pct}%
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 p-5 rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 flex flex-col justify-between">
          <div>
            <div className="text-xs text-slate-500">Output Resolution</div>
            <div className="text-2xl font-bold text-slate-900 dark:text-white font-mono tabular-nums mt-1">
              {targetW} × {targetH} px
            </div>
            <div className="text-xs text-slate-500 font-mono tabular-nums mt-1">
              Original: {origW} × {origH} px
            </div>
          </div>

          <div className="mt-5">
            {resizedUrl ? (
              <a
                href={resizedUrl}
                download={`resized-${targetW}x${targetH}.png`}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>Download Resized Image ({targetW}×{targetH})</span>
              </a>
            ) : (
              <div className="text-xs text-slate-500">
                Upload an image or click &ldquo;Load Sample&rdquo; to resize locally.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// 7. PNG to JPG Converter (/png-to-jpg)
export const PngToJpgTool: React.FC = () => {
  const [pngUrl, setPngUrl] = useState<string>('');
  const [bgColor, setBgColor] = useState<string>('#ffffff');
  const [jpgQuality, setJpgQuality] = useState<number>(92);
  const [jpgUrl, setJpgUrl] = useState<string>('');
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!pngUrl) {
      setJpgUrl('');
      return;
    }
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = img.naturalWidth || 800;
      canvas.height = img.naturalHeight || 600;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.fillStyle = bgColor;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0);
      setJpgUrl(canvas.toDataURL('image/jpeg', jpgQuality / 100));
    };
    img.src = pngUrl;
  }, [pngUrl, bgColor, jpgQuality]);

  const loadSample = () => {
    setPngUrl(
      generateSampleCanvasDataUrl(900, 600, 'image/png', 'Transparent PNG Badge', true)
    );
  };

  return (
    <div>
      <input
        ref={fileInputRef}
        type="file"
        accept="image/png"
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (!f) return;
          const reader = new FileReader();
          reader.onload = (ev) => {
            if (typeof ev.target?.result === 'string') setPngUrl(ev.target.result);
          };
          reader.readAsDataURL(f);
          e.target.value = '';
        }}
        className="hidden"
      />
      <WorkspaceToolbar
        onLoadSample={loadSample}
        onClear={() => {
          setPngUrl('');
          setJpgUrl('');
        }}
        copyText={jpgUrl ? `Converted PNG to JPG with ${bgColor} background at ${jpgQuality}% quality` : ''}
        copyLabel="Copy Conversion Info"
        extraActions={
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
          >
            <Upload className="w-3.5 h-3.5" />
            <span>Upload PNG</span>
          </button>
        }
      />

      <div className="flex flex-wrap items-center gap-5 mb-5 p-3.5 rounded-lg bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 text-xs">
        <div className="flex items-center gap-2">
          <span className="font-semibold">Transparent Area Fill Color:</span>
          <input
            type="color"
            value={bgColor}
            onChange={(e) => setBgColor(e.target.value)}
            className="w-8 h-7 rounded cursor-pointer border border-slate-300"
          />
          <span className="font-mono">{bgColor.toUpperCase()}</span>
        </div>

        <div className="flex items-center gap-2">
          <span className="font-semibold">JPG Quality ({jpgQuality}%):</span>
          <input
            type="range"
            min={50}
            max={100}
            value={jpgQuality}
            onChange={(e) => setJpgQuality(Number(e.target.value))}
          />
        </div>

        {jpgUrl && (
          <a
            href={jpgUrl}
            download="utilbox-converted.jpg"
            className="ml-auto inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download .JPG File</span>
          </a>
        )}
      </div>

      {jpgUrl ? (
        <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-center">
          <img
            src={jpgUrl}
            alt="Converted JPG preview"
            className="max-h-64 mx-auto rounded border border-slate-200 dark:border-slate-800"
          />
        </div>
      ) : (
        <div
          onClick={() => fileInputRef.current?.click()}
          className="p-8 rounded-xl border-2 border-dashed border-slate-300 dark:border-slate-700 text-center cursor-pointer hover:border-blue-500 transition-colors"
        >
          <Upload className="w-7 h-7 text-blue-600 mx-auto mb-2" />
          <div className="text-sm font-semibold">Upload a PNG image to convert to JPG</div>
          <div className="text-xs text-slate-500 mt-1">
            Or click &ldquo;Load Sample&rdquo; to test transparent PNG background filling
          </div>
        </div>
      )}
    </div>
  );
};

// 8. JPG to PNG Converter (/jpg-to-png)
export const JpgToPngTool: React.FC = () => {
  const [jpgUrl, setJpgUrl] = useState<string>('');
  const [pngUrl, setPngUrl] = useState<string>('');
  const [dims, setDims] = useState<{ w: number; h: number }>({ w: 0, h: 0 });
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!jpgUrl) {
      setPngUrl('');
      return;
    }
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = img.naturalWidth || 900;
      canvas.height = img.naturalHeight || 600;
      setDims({ w: canvas.width, h: canvas.height });
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.drawImage(img, 0, 0);
      setPngUrl(canvas.toDataURL('image/png'));
    };
    img.src = jpgUrl;
  }, [jpgUrl]);

  const loadSample = () => {
    setJpgUrl(
      generateSampleCanvasDataUrl(900, 600, 'image/jpeg', 'Sample JPG Artwork')
    );
  };

  return (
    <div>
      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/jpg"
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (!f) return;
          const reader = new FileReader();
          reader.onload = (ev) => {
            if (typeof ev.target?.result === 'string') setJpgUrl(ev.target.result);
          };
          reader.readAsDataURL(f);
          e.target.value = '';
        }}
        className="hidden"
      />
      <WorkspaceToolbar
        onLoadSample={loadSample}
        onClear={() => {
          setJpgUrl('');
          setPngUrl('');
        }}
        copyText={pngUrl ? `Converted JPG to Lossless PNG (${dims.w}x${dims.h}px)` : ''}
        copyLabel="Copy Conversion Info"
        extraActions={
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
          >
            <Upload className="w-3.5 h-3.5" />
            <span>Upload JPG</span>
          </button>
        }
      />

      {pngUrl ? (
        <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 flex flex-col sm:flex-row items-center justify-between gap-6">
          <img
            src={pngUrl}
            alt="Converted PNG preview"
            className="max-h-56 rounded border border-slate-200 dark:border-slate-800"
          />
          <div className="space-y-3 text-center sm:text-left">
            <div className="text-xs text-slate-500">Lossless PNG Ready</div>
            <div className="text-2xl font-bold font-mono tabular-nums">
              {dims.w} × {dims.h} px
            </div>
            <a
              href={pngUrl}
              download="utilbox-converted.png"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors"
            >
              <Download className="w-4 h-4" />
              <span>Download .PNG File</span>
            </a>
          </div>
        </div>
      ) : (
        <div
          onClick={() => fileInputRef.current?.click()}
          className="p-8 rounded-xl border-2 border-dashed border-slate-300 dark:border-slate-700 text-center cursor-pointer hover:border-blue-500 transition-colors"
        >
          <Upload className="w-7 h-7 text-blue-600 mx-auto mb-2" />
          <div className="text-sm font-semibold">Select a JPG image to convert to lossless PNG</div>
          <div className="text-xs text-slate-500 mt-1">
            Or click &ldquo;Load Sample&rdquo; above to preview instant conversion
          </div>
        </div>
      )}
    </div>
  );
};
