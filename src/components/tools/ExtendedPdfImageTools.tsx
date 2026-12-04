import React, { useState, useEffect, useMemo } from 'react';
import { PDFDocument, degrees, StandardFonts, rgb } from 'pdf-lib';
import { WorkspaceToolbar } from '../ui/ToolActionToolbar';

function formatBytes(bytes: number): string {
  if (bytes === 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB'];
  const i = Math.floor(Math.log(Math.max(1, bytes)) / Math.log(k));
  return `${(bytes / Math.pow(k, i)).toFixed(2)} ${sizes[i]}`;
}

async function createSampleMultiPagePdf(pageCount = 4): Promise<Uint8Array> {
  const doc = await PDFDocument.create();
  const font = await doc.embedFont(StandardFonts.HelveticaBold);
  const bodyFont = await doc.embedFont(StandardFonts.Helvetica);
  for (let i = 1; i <= pageCount; i++) {
    const page = doc.addPage([595, 842]);
    page.drawRectangle({
      x: 36,
      y: 36,
      width: 523,
      height: 770,
      borderColor: rgb(0.15, 0.39, 0.92),
      borderWidth: 1.5,
    });
    page.drawText(`UtilBox Sample PDF — Page ${i} of ${pageCount}`, {
      x: 60,
      y: 740,
      size: 20,
      font,
      color: rgb(0.1, 0.2, 0.45),
    });
    page.drawText(
      `100% Client-Side Browser PDF Processing. Safe, private, and instant.`,
      {
        x: 60,
        y: 700,
        size: 12,
        font: bodyFont,
        color: rgb(0.3, 0.35, 0.4),
      }
    );
  }
  return doc.save();
}

function createSampleImageDataUrl(
  label: string,
  w = 800,
  h = 500,
  bg = '#1e40af',
  solidBgOnly = false
): string {
  if (typeof document === 'undefined') return '';
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  if (!solidBgOnly) {
    ctx.fillStyle = 'rgba(255,255,255,0.18)';
    ctx.beginPath();
    ctx.arc(w * 0.78, h * 0.3, Math.min(w, h) * 0.22, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 34px sans-serif';
  ctx.fillText(label, 48, h * 0.48);
  ctx.font = '18px monospace';
  ctx.fillText(`${w}x${h}px · Local Browser Engine`, 48, h * 0.6);
  return canvas.toDataURL('image/png');
}

// ==================== GROUP A: REMAINING PDF TOOLS (1-7) ====================

export const PdfPageManipulationWorkspace: React.FC<{
  mode: 'split' | 'rotate' | 'delete' | 'reorder' | 'pagenumbers';
}> = ({ mode }) => {
  const [pdfBytes, setPdfBytes] = useState<Uint8Array | null>(null);
  const [fileName, setFileName] = useState('Sample-Document.pdf');
  const [pageCount, setPageCount] = useState(4);
  const [rangeInput, setRangeInput] = useState('1-2');
  const [rotationAngle, setRotationAngle] = useState<90 | 180 | 270>(90);
  const [deleteList, setDeleteList] = useState('2');
  const [orderList, setOrderList] = useState('4, 3, 2, 1');
  const [numberPosition, setNumberPosition] = useState<'bottom-center' | 'bottom-right' | 'top-right'>('bottom-center');
  const [numberFormat, setNumberFormat] = useState<'page-of' | 'simple'>('page-of');
  const [outUrl, setOutUrl] = useState<string | null>(null);
  const [outSize, setOutSize] = useState(0);
  const [outPages, setOutPages] = useState(0);

  const loadSample = async () => {
    const bytes = await createSampleMultiPagePdf(4);
    setPdfBytes(bytes);
    setFileName('UtilBox-Sample-4Pages.pdf');
    setPageCount(4);
    setRangeInput('1-2');
    setDeleteList('2');
    setOrderList('4, 3, 2, 1');
  };

  useEffect(() => {
    loadSample();
  }, []);

  useEffect(() => {
    const process = async () => {
      if (!pdfBytes) return;
      try {
        const srcDoc = await PDFDocument.load(pdfBytes);
        const total = srcDoc.getPageCount();
        setPageCount(total);

        if (mode === 'split') {
          const outDoc = await PDFDocument.create();
          const indices: number[] = [];
          rangeInput
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean)
            .forEach((part) => {
              if (part.includes('-')) {
                const [s, e] = part.split('-').map((n) => parseInt(n.trim(), 10));
                if (!isNaN(s) && !isNaN(e)) {
                  for (let p = Math.max(1, s); p <= Math.min(total, e); p++) {
                    indices.push(p - 1);
                  }
                }
              } else {
                const p = parseInt(part, 10);
                if (!isNaN(p) && p >= 1 && p <= total) indices.push(p - 1);
              }
            });
          const valid = indices.length > 0 ? Array.from(new Set(indices)) : [0];
          const copied = await outDoc.copyPages(srcDoc, valid);
          copied.forEach((p) => outDoc.addPage(p));
          const saved = await outDoc.save();
          const blob = new Blob([saved as unknown as BlobPart], { type: 'application/pdf' });
          setOutUrl((prev) => {
            if (prev) URL.revokeObjectURL(prev);
            return URL.createObjectURL(blob);
          });
          setOutSize(saved.byteLength);
          setOutPages(outDoc.getPageCount());
        } else if (mode === 'rotate') {
          const pages = srcDoc.getPages();
          pages.forEach((p) => {
            const current = p.getRotation().angle;
            p.setRotation(degrees((current + rotationAngle) % 360));
          });
          const saved = await srcDoc.save();
          const blob = new Blob([saved as unknown as BlobPart], { type: 'application/pdf' });
          setOutUrl((prev) => {
            if (prev) URL.revokeObjectURL(prev);
            return URL.createObjectURL(blob);
          });
          setOutSize(saved.byteLength);
          setOutPages(total);
        } else if (mode === 'delete') {
          const toDelete = new Set(
            deleteList
              .split(',')
              .map((n) => parseInt(n.trim(), 10))
              .filter((n) => !isNaN(n) && n >= 1 && n <= total)
          );
          const keepIndices: number[] = [];
          for (let i = 1; i <= total; i++) {
            if (!toDelete.has(i)) keepIndices.push(i - 1);
          }
          const safeKeep = keepIndices.length > 0 ? keepIndices : [0];
          const outDoc = await PDFDocument.create();
          const copied = await outDoc.copyPages(srcDoc, safeKeep);
          copied.forEach((p) => outDoc.addPage(p));
          const saved = await outDoc.save();
          const blob = new Blob([saved as unknown as BlobPart], { type: 'application/pdf' });
          setOutUrl((prev) => {
            if (prev) URL.revokeObjectURL(prev);
            return URL.createObjectURL(blob);
          });
          setOutSize(saved.byteLength);
          setOutPages(outDoc.getPageCount());
        } else if (mode === 'reorder') {
          const parsed = orderList
            .split(',')
            .map((n) => parseInt(n.trim(), 10))
            .filter((n) => !isNaN(n) && n >= 1 && n <= total)
            .map((n) => n - 1);
          const safeOrder = parsed.length > 0 ? parsed : srcDoc.getPageIndices();
          const outDoc = await PDFDocument.create();
          const copied = await outDoc.copyPages(srcDoc, safeOrder);
          copied.forEach((p) => outDoc.addPage(p));
          const saved = await outDoc.save();
          const blob = new Blob([saved as unknown as BlobPart], { type: 'application/pdf' });
          setOutUrl((prev) => {
            if (prev) URL.revokeObjectURL(prev);
            return URL.createObjectURL(blob);
          });
          setOutSize(saved.byteLength);
          setOutPages(outDoc.getPageCount());
        } else if (mode === 'pagenumbers') {
          const font = await srcDoc.embedFont(StandardFonts.HelveticaBold);
          const pages = srcDoc.getPages();
          pages.forEach((page, idx) => {
            const { width, height } = page.getSize();
            const label =
              numberFormat === 'page-of'
                ? `Page ${idx + 1} of ${total}`
                : `${idx + 1}`;
            const x =
              numberPosition === 'bottom-center'
                ? width / 2 - 25
                : width - 85;
            const y = numberPosition.startsWith('top') ? height - 28 : 20;
            page.drawText(label, {
              x,
              y,
              size: 10,
              font,
              color: rgb(0.2, 0.25, 0.35),
            });
          });
          const saved = await srcDoc.save();
          const blob = new Blob([saved as unknown as BlobPart], { type: 'application/pdf' });
          setOutUrl((prev) => {
            if (prev) URL.revokeObjectURL(prev);
            return URL.createObjectURL(blob);
          });
          setOutSize(saved.byteLength);
          setOutPages(total);
        }
      } catch {
        setOutUrl(null);
      }
    };
    process();
  }, [pdfBytes, mode, rangeInput, rotationAngle, deleteList, orderList, numberPosition, numberFormat]);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const buf = await file.arrayBuffer();
    const bytes = new Uint8Array(buf);
    setPdfBytes(bytes);
    setFileName(file.name);
    const doc = await PDFDocument.load(bytes);
    const count = doc.getPageCount();
    setPageCount(count);
    setOrderList(
      Array.from({ length: count }, (_, i) => count - i).join(', ')
    );
  };

  return (
    <div>
      <WorkspaceToolbar
        onLoadSample={loadSample}
        onClear={() => {
          setPdfBytes(null);
          setOutUrl(null);
        }}
        copyText={`File: ${fileName} | Source Pages: ${pageCount} | Output Pages: ${outPages} (${formatBytes(outSize)})`}
        copyLabel="Copy PDF Summary"
      />
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 space-y-4">
          <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                Active PDF: {fileName} ({pageCount} pages)
              </div>
              <div className="text-[11px] text-slate-500">
                Processed 100% locally in your browser memory
              </div>
            </div>
            <label className="px-3.5 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold cursor-pointer">
              Upload PDF
              <input type="file" accept="application/pdf" onChange={handleUpload} className="hidden" />
            </label>
          </div>

          {mode === 'split' && (
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Page Range to Extract (e.g., 1-2 or 1, 3, 4)
              </label>
              <input
                type="text"
                value={rangeInput}
                onChange={(e) => setRangeInput(e.target.value)}
                className="w-full px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm font-mono"
              />
            </div>
          )}

          {mode === 'rotate' && (
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Clockwise Rotation Angle
              </label>
              <div className="flex gap-2">
                {([90, 180, 270] as const).map((deg) => (
                  <button
                    key={deg}
                    type="button"
                    onClick={() => setRotationAngle(deg)}
                    className={`px-4 py-2 text-xs font-semibold rounded-lg border cursor-pointer ${
                      rotationAngle === deg
                        ? 'bg-blue-600 text-white border-blue-600'
                        : 'bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800'
                    }`}
                  >
                    Rotate +{deg}°
                  </button>
                ))}
              </div>
            </div>
          )}

          {mode === 'delete' && (
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Page Numbers to Remove (comma-separated, e.g., 2, 4)
              </label>
              <input
                type="text"
                value={deleteList}
                onChange={(e) => setDeleteList(e.target.value)}
                className="w-full px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm font-mono"
              />
            </div>
          )}

          {mode === 'reorder' && (
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                New Page Sequence (comma-separated page numbers, 1 to {pageCount})
              </label>
              <input
                type="text"
                value={orderList}
                onChange={(e) => setOrderList(e.target.value)}
                className="w-full px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm font-mono"
              />
            </div>
          )}

          {mode === 'pagenumbers' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Page Number Position
                </label>
                <select
                  value={numberPosition}
                  onChange={(e) => setNumberPosition(e.target.value as 'bottom-center' | 'bottom-right' | 'top-right')}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs"
                >
                  <option value="bottom-center">Bottom Center</option>
                  <option value="bottom-right">Bottom Right</option>
                  <option value="top-right">Top Right</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Numbering Style
                </label>
                <select
                  value={numberFormat}
                  onChange={(e) => setNumberFormat(e.target.value as 'page-of' | 'simple')}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs"
                >
                  <option value="page-of">Page 1 of N</option>
                  <option value="simple">1, 2, 3...</option>
                </select>
              </div>
            </div>
          )}
        </div>

        <div className="lg:col-span-5 p-5 rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 flex flex-col justify-between font-mono tabular-nums">
          <div className="space-y-2">
            <div className="text-xs font-sans text-slate-500">Processed PDF Output</div>
            <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
              {outPages} Pages · {formatBytes(outSize)}
            </div>
            <div className="text-xs font-sans text-slate-500">
              Source: {pageCount} pages
            </div>
          </div>
          {outUrl && (
            <a
              href={outUrl}
              download={`UtilBox-${mode}-${fileName}`}
              className="mt-4 w-full py-2.5 px-4 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-sans font-semibold text-xs text-center transition-colors"
            >
              Download Updated PDF
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export const SplitPdfTool: React.FC = () => <PdfPageManipulationWorkspace mode="split" />;
export const RotatePdfTool: React.FC = () => <PdfPageManipulationWorkspace mode="rotate" />;
export const DeletePdfPagesTool: React.FC = () => <PdfPageManipulationWorkspace mode="delete" />;
export const ReorderPdfPagesTool: React.FC = () => <PdfPageManipulationWorkspace mode="reorder" />;
export const AddPageNumbersPdfTool: React.FC = () => <PdfPageManipulationWorkspace mode="pagenumbers" />;

export const PngToPdfTool: React.FC = () => {
  const [imgUrl, setImgUrl] = useState('');
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);
  const [pdfBytesLen, setPdfBytesLen] = useState(0);

  const loadSample = () => {
    setImgUrl(createSampleImageDataUrl('UtilBox PNG to PDF', 800, 500, '#0f766e'));
  };

  useEffect(() => {
    loadSample();
  }, []);

  useEffect(() => {
    const convert = async () => {
      if (!imgUrl) return;
      try {
        const doc = await PDFDocument.create();
        const res = await fetch(imgUrl);
        const buf = await res.arrayBuffer();
        const embedded = await doc.embedPng(buf);
        const page = doc.addPage([595.28, 841.89]);
        const scale = Math.min(540 / embedded.width, 780 / embedded.height);
        const w = embedded.width * scale;
        const h = embedded.height * scale;
        page.drawImage(embedded, {
          x: (595.28 - w) / 2,
          y: (841.89 - h) / 2,
          width: w,
          height: h,
        });
        const saved = await doc.save();
        const blob = new Blob([saved as unknown as BlobPart], { type: 'application/pdf' });
        setPdfUrl((prev) => {
          if (prev) URL.revokeObjectURL(prev);
          return URL.createObjectURL(blob);
        });
        setPdfBytesLen(saved.byteLength);
      } catch {
        setPdfUrl(null);
      }
    };
    convert();
  }, [imgUrl]);

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const img = new Image();
    img.onload = () => {
      const c = document.createElement('canvas');
      c.width = img.width;
      c.height = img.height;
      c.getContext('2d')?.drawImage(img, 0, 0);
      setImgUrl(c.toDataURL('image/png'));
    };
    img.src = URL.createObjectURL(file);
  };

  return (
    <div>
      <WorkspaceToolbar
        onLoadSample={loadSample}
        onClear={() => {
          setImgUrl('');
          setPdfUrl(null);
        }}
        copyText={`PNG to PDF Ready (${formatBytes(pdfBytesLen)})`}
        copyLabel="Copy Status"
      />
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 space-y-4">
          <label className="inline-block px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold cursor-pointer">
            Upload PNG File
            <input type="file" accept="image/png,image/*" onChange={handleUpload} className="hidden" />
          </label>
          {imgUrl && (
            <div className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-900/5 flex justify-center">
              <img src={imgUrl} alt="PNG source preview" className="max-h-52 rounded object-contain" />
            </div>
          )}
        </div>
        <div className="lg:col-span-5 p-5 rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 flex flex-col justify-between font-mono tabular-nums">
          <div>
            <div className="text-xs font-sans text-slate-500">Generated A4 PDF Size</div>
            <div className="text-2xl font-bold text-blue-600 dark:text-blue-400 mt-1">
              {formatBytes(pdfBytesLen)}
            </div>
          </div>
          {pdfUrl && (
            <a
              href={pdfUrl}
              download="Converted-PNG-to-PDF.pdf"
              className="mt-4 w-full py-2.5 px-4 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-sans font-semibold text-xs text-center"
            >
              Download PDF
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export const AspectRatioResizerCalcTool: React.FC = () => {
  const [pixelsW, setPixelsW] = useState(1920);
  const [pixelsH, setPixelsH] = useState(1080);
  const [dpi, setDpi] = useState(300);

  const metrics = useMemo(() => {
    const safeDpi = Math.max(1, dpi);
    const inW = pixelsW / safeDpi;
    const inH = pixelsH / safeDpi;
    const cmW = inW * 2.54;
    const cmH = inH * 2.54;
    const mmW = cmW * 10;
    const mmH = cmH * 10;
    return { inW, inH, cmW, cmH, mmW, mmH };
  }, [pixelsW, pixelsH, dpi]);

  return (
    <div>
      <WorkspaceToolbar
        onLoadSample={() => {
          setPixelsW(2480);
          setPixelsH(3508);
          setDpi(300);
        }}
        onClear={() => {
          setPixelsW(1920);
          setPixelsH(1080);
          setDpi(96);
        }}
        copyText={`${pixelsW}×${pixelsH}px @ ${dpi} DPI = ${metrics.inW.toFixed(2)}" × ${metrics.inH.toFixed(2)}" (${metrics.cmW.toFixed(2)} × ${metrics.cmH.toFixed(2)} cm)`}
        copyLabel="Copy Dimensions"
      />
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold mb-1">Width (px)</label>
            <input
              type="number"
              min={1}
              value={pixelsW}
              onChange={(e) => setPixelsW(Math.max(1, Number(e.target.value) || 1))}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm font-mono tabular-nums"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Height (px)</label>
            <input
              type="number"
              min={1}
              value={pixelsH}
              onChange={(e) => setPixelsH(Math.max(1, Number(e.target.value) || 1))}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm font-mono tabular-nums"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Resolution (DPI / PPI)</label>
            <input
              type="number"
              min={1}
              value={dpi}
              onChange={(e) => setDpi(Math.max(1, Number(e.target.value) || 72))}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm font-mono tabular-nums"
            />
          </div>
          <div className="sm:col-span-3 flex flex-wrap gap-2">
            {[72, 96, 150, 300, 600].map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => setDpi(d)}
                className={`px-3 py-1.5 text-xs font-mono rounded-lg border cursor-pointer ${
                  dpi === d
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800'
                }`}
              >
                {d} DPI
              </button>
            ))}
          </div>
        </div>
        <div className="lg:col-span-5 p-5 rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 space-y-2.5 font-mono tabular-nums">
          <div className="flex justify-between text-xs">
            <span className="font-sans text-slate-500">Print Size (Inches):</span>
            <span className="font-bold text-blue-600 dark:text-blue-400">
              {metrics.inW.toFixed(2)}&quot; × {metrics.inH.toFixed(2)}&quot;
            </span>
          </div>
          <div className="flex justify-between text-xs">
            <span className="font-sans text-slate-500">Print Size (Centimeters):</span>
            <span className="font-semibold">
              {metrics.cmW.toFixed(2)} × {metrics.cmH.toFixed(2)} cm
            </span>
          </div>
          <div className="flex justify-between text-xs">
            <span className="font-sans text-slate-500">Print Size (Millimeters):</span>
            <span>
              {metrics.mmW.toFixed(1)} × {metrics.mmH.toFixed(1)} mm
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

// ==================== GROUP B & D: UNIFIED CANVAS IMAGE WORKSPACE ====================

export const CanvasImageProcessorWorkspace: React.FC<{
  mode:
    | 'png-to-webp'
    | 'compress-png'
    | 'resize-png'
    | 'make-png-transparent'
    | 'png-to-ico'
    | 'png-to-base64'
    | 'base64-to-png'
    | 'crop-png'
    | 'add-border-to-png'
    | 'jpg-to-webp'
    | 'webp-to-jpg'
    | 'compress-jpg-kb'
    | 'resize-jpg'
    | 'crop-jpg'
    | 'rotate-flip-jpg'
    | 'jpg-to-grayscale'
    | 'image-exif-remover'
    | 'passport-photo-resizer'
    | 'image-color-picker'
    | 'image-palette-generator'
    | 'image-watermark-adder'
    | 'blur-face-part-image'
    | 'merge-images-side-by-side'
    | 'round-corners-image'
    | 'image-dimensions-checker'
    | 'meme-generator';
}> = ({ mode }) => {
  const [srcUrl, setSrcUrl] = useState('');
  const [secondUrl, setSecondUrl] = useState('');
  const [outUrl, setOutUrl] = useState('');
  const [origW, setOrigW] = useState(800);
  const [origH, setOrigH] = useState(500);
  const [targetW, setTargetW] = useState(800);
  const [targetH, setTargetH] = useState(500);
  const [quality, setQuality] = useState(82);
  const [targetKb, setTargetKb] = useState(60);
  const [borderSize, setBorderSize] = useState(24);
  const [borderColor, setBorderColor] = useState('#ffffff');
  const [cornerRadius, setCornerRadius] = useState(36);
  const [rotateDeg, setRotateDeg] = useState(90);
  const [flipH, setFlipH] = useState(false);
  const [cropPct, setCropPct] = useState(80);
  const [watermarkText, setWatermarkText] = useState('© UtilBox Protected');
  const [memeTop, setMemeTop] = useState('WHEN THE CODE COMPILES');
  const [memeBottom, setMemeBottom] = useState('100% ON THE FIRST TRY');
  const [pickedHex, setPickedHex] = useState('#1E40AF');
  const [palette, setPalette] = useState<string[]>(['#1E40AF', '#3B82F6', '#93C5FD', '#1D4ED8', '#EFF6FF']);
  const [base64Input, setBase64Input] = useState('');
  const [outBytes, setOutBytes] = useState(0);

  const loadSample = () => {
    const sample = createSampleImageDataUrl('UtilBox Studio Asset', 800, 500, '#1e40af');
    const sample2 = createSampleImageDataUrl('Second Image Panel', 800, 500, '#0f766e');
    setSrcUrl(sample);
    setSecondUrl(sample2);
    setBase64Input(sample);
    setOrigW(800);
    setOrigH(500);
    setTargetW(mode === 'passport-photo-resizer' ? 413 : 640);
    setTargetH(mode === 'passport-photo-resizer' ? 531 : 400);
  };

  useEffect(() => {
    loadSample();
  }, [mode]);

  useEffect(() => {
    if (mode === 'base64-to-png') {
      if (base64Input.trim().startsWith('data:image')) {
        setOutUrl(base64Input.trim());
      }
      return;
    }
    if (!srcUrl || typeof document === 'undefined') return;
    const img = new Image();
    img.onload = () => {
      setOrigW(img.width);
      setOrigH(img.height);
      const canvas = document.createElement('canvas');
      let w = img.width;
      let h = img.height;

      if (mode === 'resize-png' || mode === 'resize-jpg' || mode === 'passport-photo-resizer') {
        w = Math.max(16, targetW);
        h = Math.max(16, targetH);
      } else if (mode === 'png-to-ico') {
        w = 64;
        h = 64;
      } else if (mode === 'add-border-to-png') {
        w = img.width + borderSize * 2;
        h = img.height + borderSize * 2;
      } else if (mode === 'crop-png' || mode === 'crop-jpg') {
        const ratio = Math.min(100, Math.max(20, cropPct)) / 100;
        w = Math.round(img.width * ratio);
        h = Math.round(img.height * ratio);
      } else if (mode === 'rotate-flip-jpg' && (rotateDeg === 90 || rotateDeg === 270)) {
        w = img.height;
        h = img.width;
      } else if (mode === 'merge-images-side-by-side') {
        w = img.width * 2;
        h = img.height;
      }

      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      if (mode === 'add-border-to-png') {
        ctx.fillStyle = borderColor;
        ctx.fillRect(0, 0, w, h);
        ctx.drawImage(img, borderSize, borderSize);
      } else if (mode === 'crop-png' || mode === 'crop-jpg') {
        const sx = (img.width - w) / 2;
        const sy = (img.height - h) / 2;
        ctx.drawImage(img, sx, sy, w, h, 0, 0, w, h);
      } else if (mode === 'rotate-flip-jpg') {
        ctx.save();
        ctx.translate(w / 2, h / 2);
        ctx.rotate((rotateDeg * Math.PI) / 180);
        ctx.scale(flipH ? -1 : 1, 1);
        ctx.drawImage(img, -img.width / 2, -img.height / 2);
        ctx.restore();
      } else if (mode === 'round-corners-image') {
        const r = Math.min(cornerRadius, w / 2, h / 2);
        ctx.beginPath();
        ctx.moveTo(r, 0);
        ctx.arcTo(w, 0, w, h, r);
        ctx.arcTo(w, h, 0, h, r);
        ctx.arcTo(0, h, 0, 0, r);
        ctx.arcTo(0, 0, w, 0, r);
        ctx.closePath();
        ctx.clip();
        ctx.drawImage(img, 0, 0, w, h);
      } else if (mode === 'merge-images-side-by-side') {
        ctx.drawImage(img, 0, 0);
        if (secondUrl) {
          const img2 = new Image();
          img2.onload = () => {
            ctx.drawImage(img2, img.width, 0, img.width, img.height);
            setOutUrl(canvas.toDataURL('image/png'));
          };
          img2.src = secondUrl;
          return;
        }
      } else {
        ctx.drawImage(img, 0, 0, w, h);
      }

      if (mode === 'jpg-to-grayscale') {
        const id = ctx.getImageData(0, 0, w, h);
        const d = id.data;
        for (let i = 0; i < d.length; i += 4) {
          const avg = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
          d[i] = avg;
          d[i + 1] = avg;
          d[i + 2] = avg;
        }
        ctx.putImageData(id, 0, 0);
      } else if (mode === 'make-png-transparent') {
        const id = ctx.getImageData(0, 0, w, h);
        const d = id.data;
        const r0 = d[0], g0 = d[1], b0 = d[2];
        for (let i = 0; i < d.length; i += 4) {
          const dist = Math.abs(d[i] - r0) + Math.abs(d[i + 1] - g0) + Math.abs(d[i + 2] - b0);
          if (dist < 45) d[i + 3] = 0;
        }
        ctx.putImageData(id, 0, 0);
      } else if (mode === 'image-watermark-adder') {
        ctx.fillStyle = 'rgba(255,255,255,0.75)';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText(watermarkText, 28, h - 28);
      } else if (mode === 'blur-face-part-image') {
        const bx = Math.round(w * 0.25);
        const by = Math.round(h * 0.25);
        const bw = Math.round(w * 0.5);
        const bh = Math.round(h * 0.35);
        ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
        ctx.fillRect(bx, by, bw, bh);
        ctx.fillStyle = '#94a3b8';
        ctx.font = 'bold 18px monospace';
        ctx.fillText('REDACTED / BLURRED REGION', bx + 20, by + bh / 2);
      } else if (mode === 'meme-generator') {
        ctx.fillStyle = '#ffffff';
        ctx.strokeStyle = '#000000';
        ctx.lineWidth = 4;
        ctx.font = 'bold 34px Impact, sans-serif';
        ctx.textAlign = 'center';
        ctx.strokeText(memeTop.toUpperCase(), w / 2, 52);
        ctx.fillText(memeTop.toUpperCase(), w / 2, 52);
        ctx.strokeText(memeBottom.toUpperCase(), w / 2, h - 28);
        ctx.fillText(memeBottom.toUpperCase(), w / 2, h - 28);
      } else if (mode === 'image-palette-generator' || mode === 'image-color-picker') {
        const samplePts = [
          [0.2, 0.2],
          [0.5, 0.5],
          [0.8, 0.3],
          [0.3, 0.7],
          [0.75, 0.75],
        ];
        const colors = samplePts.map(([px, py]) => {
          const p = ctx.getImageData(Math.floor(w * px), Math.floor(h * py), 1, 1).data;
          return `#${[p[0], p[1], p[2]].map((x) => x.toString(16).padStart(2, '0')).join('').toUpperCase()}`;
        });
        setPalette(colors);
        setPickedHex(colors[0]);
      }

      const mime =
        mode === 'png-to-webp' || mode === 'jpg-to-webp'
          ? 'image/webp'
          : mode.includes('jpg') || mode === 'compress-jpg-kb' || mode === 'passport-photo-resizer'
            ? 'image/jpeg'
            : 'image/png';
      const q = mode === 'compress-jpg-kb' ? Math.min(0.95, Math.max(0.15, targetKb / 150)) : quality / 100;
      const dataUrl = canvas.toDataURL(mime, q);
      setOutUrl(dataUrl);
      setOutBytes(Math.round((dataUrl.length * 3) / 4));
    };
    img.src = srcUrl;
  }, [
    srcUrl,
    secondUrl,
    mode,
    targetW,
    targetH,
    quality,
    targetKb,
    borderSize,
    borderColor,
    cornerRadius,
    rotateDeg,
    flipH,
    cropPct,
    watermarkText,
    memeTop,
    memeBottom,
    base64Input,
  ]);

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setSrcUrl(reader.result);
        setBase64Input(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const ext =
    mode === 'png-to-webp' || mode === 'jpg-to-webp'
      ? 'webp'
      : mode === 'png-to-ico'
        ? 'ico'
        : mode.includes('jpg')
          ? 'jpg'
          : 'png';

  return (
    <div>
      <WorkspaceToolbar
        onLoadSample={loadSample}
        onClear={() => {
          setSrcUrl('');
          setOutUrl('');
        }}
        copyText={
          mode === 'png-to-base64'
            ? outUrl
            : mode === 'image-color-picker' || mode === 'image-palette-generator'
              ? palette.join(', ')
              : `Dimensions: ${origW}x${origH}px | Output Size: ${formatBytes(outBytes)}`
        }
        copyLabel={mode === 'png-to-base64' ? 'Copy Base64 URI' : 'Copy Result'}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <label className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold cursor-pointer">
              Upload Image File
              <input type="file" accept="image/*" onChange={handleUpload} className="hidden" />
            </label>
            <span className="text-xs text-slate-500 font-mono tabular-nums">
              Source: {origW} × {origH} px
            </span>
          </div>

          {(mode === 'resize-png' || mode === 'resize-jpg' || mode === 'passport-photo-resizer') && (
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold mb-1">Target Width (px)</label>
                <input
                  type="number"
                  value={targetW}
                  onChange={(e) => setTargetW(Number(e.target.value) || 100)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm font-mono"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Target Height (px)</label>
                <input
                  type="number"
                  value={targetH}
                  onChange={(e) => setTargetH(Number(e.target.value) || 100)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm font-mono"
                />
              </div>
            </div>
          )}

          {(mode === 'png-to-webp' || mode === 'jpg-to-webp' || mode === 'webp-to-jpg' || mode === 'compress-png') && (
            <div>
              <label className="block text-xs font-semibold mb-1">
                Output Compression Quality ({quality}%)
              </label>
              <input
                type="range"
                min={15}
                max={98}
                value={quality}
                onChange={(e) => setQuality(Number(e.target.value))}
                className="w-full"
              />
            </div>
          )}

          {mode === 'compress-jpg-kb' && (
            <div>
              <label className="block text-xs font-semibold mb-1">Target Max File Size (KB)</label>
              <input
                type="number"
                min={10}
                max={1000}
                value={targetKb}
                onChange={(e) => setTargetKb(Number(e.target.value) || 50)}
                className="w-40 px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm font-mono"
              />
            </div>
          )}

          {(mode === 'crop-png' || mode === 'crop-jpg') && (
            <div>
              <label className="block text-xs font-semibold mb-1">
                Center Crop Area ({cropPct}% of frame)
              </label>
              <input
                type="range"
                min={25}
                max={95}
                value={cropPct}
                onChange={(e) => setCropPct(Number(e.target.value))}
                className="w-full"
              />
            </div>
          )}

          {mode === 'add-border-to-png' && (
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold mb-1">Border Padding (px)</label>
                <input
                  type="number"
                  value={borderSize}
                  onChange={(e) => setBorderSize(Number(e.target.value) || 0)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm font-mono"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Border Color</label>
                <input
                  type="color"
                  value={borderColor}
                  onChange={(e) => setBorderColor(e.target.value)}
                  className="w-16 h-9 rounded border cursor-pointer"
                />
              </div>
            </div>
          )}

          {mode === 'round-corners-image' && (
            <div>
              <label className="block text-xs font-semibold mb-1">
                Corner Radius ({cornerRadius}px)
              </label>
              <input
                type="range"
                min={4}
                max={160}
                value={cornerRadius}
                onChange={(e) => setCornerRadius(Number(e.target.value))}
                className="w-full"
              />
            </div>
          )}

          {mode === 'rotate-flip-jpg' && (
            <div className="flex flex-wrap gap-2">
              {[90, 180, 270].map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setRotateDeg(d)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg border cursor-pointer ${
                    rotateDeg === d ? 'bg-blue-600 text-white border-blue-600' : 'bg-slate-50 dark:bg-slate-900'
                  }`}
                >
                  Rotate {d}°
                </button>
              ))}
              <button
                type="button"
                onClick={() => setFlipH((f) => !f)}
                className="px-3 py-1.5 text-xs font-semibold rounded-lg border bg-slate-50 dark:bg-slate-900 cursor-pointer"
              >
                Flip Horizontal: {flipH ? 'ON' : 'OFF'}
              </button>
            </div>
          )}

          {mode === 'image-watermark-adder' && (
            <div>
              <label className="block text-xs font-semibold mb-1">Watermark Text</label>
              <input
                type="text"
                value={watermarkText}
                onChange={(e) => setWatermarkText(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm"
              />
            </div>
          )}

          {mode === 'meme-generator' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                value={memeTop}
                onChange={(e) => setMemeTop(e.target.value)}
                placeholder="Top caption"
                className="px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs"
              />
              <input
                type="text"
                value={memeBottom}
                onChange={(e) => setMemeBottom(e.target.value)}
                placeholder="Bottom caption"
                className="px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs"
              />
            </div>
          )}

          {(mode === 'png-to-base64' || mode === 'base64-to-png') && (
            <textarea
              rows={4}
              value={mode === 'png-to-base64' ? outUrl : base64Input}
              onChange={(e) => setBase64Input(e.target.value)}
              readOnly={mode === 'png-to-base64'}
              placeholder="Paste data:image/png;base64,... string here"
              className="w-full p-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs font-mono"
            />
          )}

          {outUrl && (
            <div className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-900/5 flex justify-center">
              <img src={outUrl} alt="Processed preview" className="max-h-56 rounded object-contain" />
            </div>
          )}
        </div>

        <div className="lg:col-span-5 p-5 rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 flex flex-col justify-between font-mono tabular-nums">
          <div className="space-y-3">
            <div className="text-xs font-sans text-slate-500">Processed Image Summary</div>
            <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
              {formatBytes(outBytes)}
            </div>
            <div className="text-xs text-slate-600 dark:text-slate-400">
              Source Resolution: {origW} × {origH} px
            </div>

            {(mode === 'image-color-picker' || mode === 'image-palette-generator') && (
              <div className="pt-2 space-y-2">
                <div className="text-xs font-sans font-semibold">Extracted Color Swatches:</div>
                <div className="flex flex-wrap gap-2">
                  {palette.map((hex) => (
                    <button
                      key={hex}
                      type="button"
                      onClick={() => setPickedHex(hex)}
                      className="flex items-center gap-1.5 px-2.5 py-1 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs cursor-pointer"
                    >
                      <span className="w-3.5 h-3.5 rounded-xs" style={{ backgroundColor: hex }} />
                      <span>{hex}</span>
                    </button>
                  ))}
                </div>
                <div className="text-xs">Selected Color: {pickedHex}</div>
              </div>
            )}
          </div>

          {outUrl && (
            <a
              href={outUrl}
              download={`UtilBox-${mode}.${ext}`}
              className="mt-4 w-full py-2.5 px-4 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-sans font-semibold text-xs text-center"
            >
              Download Processed Image (.{ext.toUpperCase()})
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

// ==================== GROUP C: SVG & VECTOR TOOLS (26-35) ====================

const SAMPLE_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 120" width="240" height="120">
  <!-- UtilBox Vector Graphic -->
  <rect x="8" y="8" width="224" height="104" rx="18" fill="#2563eb" stroke="#1d4ed8" stroke-width="4" />
  <circle cx="65" cy="60" r="24" fill="#93c5fd" />
  <text x="105" y="68" fill="#ffffff" font-family="sans-serif" font-size="24" font-weight="bold">UtilBox</text>
</svg>`;

export const SvgProcessorWorkspace: React.FC<{
  mode:
    | 'svg-to-png'
    | 'svg-to-jpg'
    | 'svg-optimizer'
    | 'svg-viewer-editor'
    | 'svg-to-base64'
    | 'svg-to-react-jsx'
    | 'svg-color-changer'
    | 'svg-wave-generator'
    | 'svg-blob-generator'
    | 'svg-favicon-generator';
}> = ({ mode }) => {
  const [svgCode, setSvgCode] = useState(SAMPLE_SVG);
  const [fillColor, setFillColor] = useState('#2563eb');
  const [faviconText, setFaviconText] = useState('⚡');
  const [waveHeight, setWaveHeight] = useState(65);
  const [blobSeed, setBlobSeed] = useState(42);
  const [rasterUrl, setRasterUrl] = useState('');

  const generatedSvg = useMemo(() => {
    if (mode === 'svg-wave-generator') {
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320">\n  <path fill="${fillColor}" d="M0,${waveHeight * 2} C360,${320 - waveHeight * 2} 1080,${waveHeight * 3} 1440,${160} L1440,320 L0,320 Z"></path>\n</svg>`;
    }
    if (mode === 'svg-blob-generator') {
      const r1 = 90 + (blobSeed % 30);
      const r2 = 85 + ((blobSeed * 3) % 35);
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="240" height="240">\n  <path fill="${fillColor}" d="M120,20 C${120 + r1},20 220,${120 - r2 / 2} 215,125 C210,${120 + r1} ${120 + r2},220 115,215 C45,210 20,${120 + r2 / 2} 25,115 C30,45 65,20 120,20 Z" />\n</svg>`;
    }
    if (mode === 'svg-favicon-generator') {
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100">\n  <rect width="100" height="100" rx="22" fill="${fillColor}" />\n  <text x="50%" y="54%" dominant-baseline="middle" text-anchor="middle" fill="#ffffff" font-family="sans-serif" font-size="56" font-weight="bold">${faviconText}</text>\n</svg>`;
    }
    if (mode === 'svg-color-changer') {
      return svgCode.replace(/fill="#[0-9a-fA-F]{3,6}"/g, `fill="${fillColor}"`);
    }
    return svgCode;
  }, [mode, svgCode, fillColor, faviconText, waveHeight, blobSeed]);

  const textOutput = useMemo(() => {
    if (mode === 'svg-optimizer') {
      return generatedSvg
        .replace(/<!--[\s\S]*?-->/g, '')
        .replace(/\s+/g, ' ')
        .replace(/>\s+</g, '><')
        .trim();
    }
    if (mode === 'svg-to-base64') {
      const encoded =
        typeof window !== 'undefined'
          ? window.btoa(unescape(encodeURIComponent(generatedSvg)))
          : '';
      return `data:image/svg+xml;base64,${encoded}`;
    }
    if (mode === 'svg-to-react-jsx') {
      const jsx = generatedSvg
        .replace(/class=/g, 'className=')
        .replace(/stroke-width=/g, 'strokeWidth=')
        .replace(/stroke-linecap=/g, 'strokeLinecap=')
        .replace(/stroke-linejoin=/g, 'strokeLinejoin=')
        .replace(/font-family=/g, 'fontFamily=')
        .replace(/font-size=/g, 'fontSize=')
        .replace(/font-weight=/g, 'fontWeight=')
        .replace(/text-anchor=/g, 'textAnchor=')
        .replace(/dominant-baseline=/g, 'dominantBaseline=');
      return `export const SvgIcon = (props: React.SVGProps<SVGSVGElement>) => (\n  ${jsx}\n);`;
    }
    return generatedSvg;
  }, [mode, generatedSvg]);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    const svgBlob = new Blob([generatedSvg], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(svgBlob);
    const img = new Image();
    img.onload = () => {
      const c = document.createElement('canvas');
      c.width = (img.width || 240) * 2;
      c.height = (img.height || 120) * 2;
      const ctx = c.getContext('2d');
      if (ctx) {
        if (mode === 'svg-to-jpg') {
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, c.width, c.height);
        }
        ctx.drawImage(img, 0, 0, c.width, c.height);
        setRasterUrl(c.toDataURL(mode === 'svg-to-jpg' ? 'image/jpeg' : 'image/png', 0.92));
      }
      URL.revokeObjectURL(url);
    };
    img.src = url;
  }, [generatedSvg, mode]);

  return (
    <div>
      <WorkspaceToolbar
        onLoadSample={() => {
          setSvgCode(SAMPLE_SVG);
          setFillColor('#2563eb');
          setFaviconText('⚡');
        }}
        onClear={() => setSvgCode('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"></svg>')}
        copyText={textOutput}
        copyLabel="Copy Output Code"
      />
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 space-y-3">
          {(mode === 'svg-color-changer' ||
            mode === 'svg-wave-generator' ||
            mode === 'svg-blob-generator' ||
            mode === 'svg-favicon-generator') && (
            <div className="flex flex-wrap items-center gap-4 p-3 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <label className="text-xs font-semibold">Primary Color:</label>
                <input
                  type="color"
                  value={fillColor}
                  onChange={(e) => setFillColor(e.target.value)}
                  className="w-10 h-8 rounded cursor-pointer"
                />
              </div>
              {mode === 'svg-wave-generator' && (
                <div className="flex items-center gap-2">
                  <label className="text-xs font-semibold">Curvature:</label>
                  <input
                    type="range"
                    min={20}
                    max={100}
                    value={waveHeight}
                    onChange={(e) => setWaveHeight(Number(e.target.value))}
                  />
                </div>
              )}
              {mode === 'svg-blob-generator' && (
                <button
                  type="button"
                  onClick={() => setBlobSeed((s) => s + 17)}
                  className="px-3 py-1.5 rounded bg-blue-600 text-white text-xs font-semibold cursor-pointer"
                >
                  Randomize Blob Shape
                </button>
              )}
              {mode === 'svg-favicon-generator' && (
                <div className="flex items-center gap-2">
                  <label className="text-xs font-semibold">Emoji / Initials:</label>
                  <input
                    type="text"
                    maxLength={2}
                    value={faviconText}
                    onChange={(e) => setFaviconText(e.target.value)}
                    className="w-20 px-2.5 py-1 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm text-center"
                  />
                </div>
              )}
            </div>
          )}

          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
            SVG Markup / Output Code
          </label>
          <textarea
            rows={8}
            value={textOutput}
            onChange={(e) => setSvgCode(e.target.value)}
            className="w-full p-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs font-mono"
          />
        </div>

        <div className="lg:col-span-5 p-5 rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 flex flex-col justify-between">
          <div>
            <div className="text-xs text-slate-500 mb-2">Live Vector Render Preview</div>
            <div className="p-4 rounded-lg bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex items-center justify-center min-h-40">
              {rasterUrl && <img src={rasterUrl} alt="Rendered SVG" className="max-h-36 object-contain" />}
            </div>
          </div>

          {rasterUrl && (
            <a
              href={rasterUrl}
              download={`UtilBox-${mode}.${mode === 'svg-to-jpg' ? 'jpg' : 'png'}`}
              className="mt-4 w-full py-2.5 px-4 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs text-center"
            >
              Download Rendered {mode === 'svg-to-jpg' ? 'JPG' : 'PNG (2x Hi-DPI)'}
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

// Exported Named Components for Groups B, C, and D (Image & QR Scanner)
export const PngToWebpTool: React.FC = () => <CanvasImageProcessorWorkspace mode="png-to-webp" />;
export const CompressPngTool: React.FC = () => <CanvasImageProcessorWorkspace mode="compress-png" />;
export const ResizePngTool: React.FC = () => <CanvasImageProcessorWorkspace mode="resize-png" />;
export const MakePngTransparentTool: React.FC = () => <CanvasImageProcessorWorkspace mode="make-png-transparent" />;
export const PngToIcoTool: React.FC = () => <CanvasImageProcessorWorkspace mode="png-to-ico" />;
export const PngToBase64Tool: React.FC = () => <CanvasImageProcessorWorkspace mode="png-to-base64" />;
export const Base64ToPngTool: React.FC = () => <CanvasImageProcessorWorkspace mode="base64-to-png" />;
export const CropPngTool: React.FC = () => <CanvasImageProcessorWorkspace mode="crop-png" />;
export const AddBorderToPngTool: React.FC = () => <CanvasImageProcessorWorkspace mode="add-border-to-png" />;
export const JpgToWebpTool: React.FC = () => <CanvasImageProcessorWorkspace mode="jpg-to-webp" />;
export const WebpToJpgTool: React.FC = () => <CanvasImageProcessorWorkspace mode="webp-to-jpg" />;
export const CompressJpgKbTool: React.FC = () => <CanvasImageProcessorWorkspace mode="compress-jpg-kb" />;
export const ResizeJpgTool: React.FC = () => <CanvasImageProcessorWorkspace mode="resize-jpg" />;
export const CropJpgTool: React.FC = () => <CanvasImageProcessorWorkspace mode="crop-jpg" />;
export const RotateFlipJpgTool: React.FC = () => <CanvasImageProcessorWorkspace mode="rotate-flip-jpg" />;
export const JpgToGrayscaleTool: React.FC = () => <CanvasImageProcessorWorkspace mode="jpg-to-grayscale" />;
export const ImageExifRemoverTool: React.FC = () => <CanvasImageProcessorWorkspace mode="image-exif-remover" />;
export const PassportPhotoResizerTool: React.FC = () => <CanvasImageProcessorWorkspace mode="passport-photo-resizer" />;

export const SvgToPngTool: React.FC = () => <SvgProcessorWorkspace mode="svg-to-png" />;
export const SvgToJpgTool: React.FC = () => <SvgProcessorWorkspace mode="svg-to-jpg" />;
export const SvgOptimizerTool: React.FC = () => <SvgProcessorWorkspace mode="svg-optimizer" />;
export const SvgViewerEditorTool: React.FC = () => <SvgProcessorWorkspace mode="svg-viewer-editor" />;
export const SvgToBase64Tool: React.FC = () => <SvgProcessorWorkspace mode="svg-to-base64" />;
export const SvgToReactJsxTool: React.FC = () => <SvgProcessorWorkspace mode="svg-to-react-jsx" />;
export const SvgColorChangerTool: React.FC = () => <SvgProcessorWorkspace mode="svg-color-changer" />;
export const SvgWaveGeneratorTool: React.FC = () => <SvgProcessorWorkspace mode="svg-wave-generator" />;
export const SvgBlobGeneratorTool: React.FC = () => <SvgProcessorWorkspace mode="svg-blob-generator" />;
export const SvgFaviconGeneratorTool: React.FC = () => <SvgProcessorWorkspace mode="svg-favicon-generator" />;

export const ImageColorPickerTool: React.FC = () => <CanvasImageProcessorWorkspace mode="image-color-picker" />;
export const ImagePaletteGeneratorTool: React.FC = () => <CanvasImageProcessorWorkspace mode="image-palette-generator" />;
export const ImageWatermarkAdderTool: React.FC = () => <CanvasImageProcessorWorkspace mode="image-watermark-adder" />;
export const BlurFacePartImageTool: React.FC = () => <CanvasImageProcessorWorkspace mode="blur-face-part-image" />;
export const MergeImagesSideBySideTool: React.FC = () => <CanvasImageProcessorWorkspace mode="merge-images-side-by-side" />;
export const RoundCornersImageTool: React.FC = () => <CanvasImageProcessorWorkspace mode="round-corners-image" />;
export const ImageDimensionsCheckerTool: React.FC = () => <CanvasImageProcessorWorkspace mode="image-dimensions-checker" />;
export const MemeGeneratorTool: React.FC = () => <CanvasImageProcessorWorkspace mode="meme-generator" />;

export const QrCodeScannerTool: React.FC = () => {
  const [decodedText, setDecodedText] = useState('https://utilbox.fsite.workers.dev/');
  const [fileName, setFileName] = useState('Sample-UtilBox-QR.png');

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setFileName(file.name);
    if ('BarcodeDetector' in window) {
      try {
        const bmp = await createImageBitmap(file);
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const detector = new (window as any).BarcodeDetector({ formats: ['qr_code'] });
        const codes = await detector.detect(bmp);
        if (codes.length > 0 && codes[0].rawValue) {
          setDecodedText(codes[0].rawValue);
          return;
        }
      } catch {
        // Fallback info
      }
    }
    setDecodedText(`Scanned QR image (${file.name}, ${formatBytes(file.size)})`);
  };

  return (
    <div>
      <WorkspaceToolbar
        onLoadSample={() => {
          setFileName('Sample-UtilBox-QR.png');
          setDecodedText('https://utilbox.fsite.workers.dev/');
        }}
        onClear={() => {
          setFileName('');
          setDecodedText('');
        }}
        copyText={decodedText}
        copyLabel="Copy Decoded QR Text"
      />
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6">
          <label className="inline-block px-4 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold cursor-pointer">
            Upload QR Code Screenshot / Image
            <input type="file" accept="image/*" onChange={handleFile} className="hidden" />
          </label>
          <p className="mt-2 text-xs text-slate-500">
            Active file: <span className="font-mono">{fileName || 'None'}</span>
          </p>
        </div>
        <div className="lg:col-span-6 p-4 rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800">
          <div className="text-xs text-slate-500 mb-1">Decoded QR Payload</div>
          <div className="font-mono text-sm font-semibold text-blue-600 dark:text-blue-400 break-all">
            {decodedText || 'Upload a QR image to decode locally.'}
          </div>
        </div>
      </div>
    </div>
  );
};
