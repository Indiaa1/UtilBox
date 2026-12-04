import fs from 'fs';
import path from 'path';
import zlib from 'zlib';

// CRC32 table for valid PNG chunks
const crcTable = new Uint32Array(256);
for (let n = 0; n < 256; n++) {
  let c = n;
  for (let k = 0; k < 8; k++) {
    c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  }
  crcTable[n] = c >>> 0;
}

function crc32(buf: Buffer): number {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c = crcTable[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

function makeChunk(type: string, data: Buffer): Buffer {
  const lenBuf = Buffer.alloc(4);
  lenBuf.writeUInt32BE(data.length, 0);
  const typeBuf = Buffer.from(type, 'ascii');
  const payload = Buffer.concat([typeBuf, data]);
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(payload), 0);
  return Buffer.concat([lenBuf, payload, crcBuf]);
}

/**
 * Generates a crisp, high-contrast UtilBox brand PNG icon ("U" glyph inside rounded blue badge)
 */
export function generateBrandPng(size: number): Buffer {
  const raw = Buffer.alloc(size * (size * 4 + 1));
  const radius = size * 0.21;

  for (let y = 0; y < size; y++) {
    const rowStart = y * (size * 4 + 1);
    raw[rowStart] = 0; // PNG Filter type 0 (None)

    for (let x = 0; x < size; x++) {
      const idx = rowStart + 1 + x * 4;

      // Normalized coordinates 0..1
      const nx = (x + 0.5) / size;
      const ny = (y + 0.5) / size;

      // Rounded rectangle hit test
      const dx = Math.max(radius - (x + 0.5), 0, (x + 0.5) - (size - radius));
      const dy = Math.max(radius - (y + 0.5), 0, (y + 0.5) - (size - radius));
      const distCorner = Math.sqrt(dx * dx + dy * dy);

      if (distCorner > radius + 0.5) {
        // Transparent outside rounded square
        raw[idx] = 0;
        raw[idx + 1] = 0;
        raw[idx + 2] = 0;
        raw[idx + 3] = 0;
        continue;
      }

      // Smooth anti-aliased edge alpha
      const edgeAlpha =
        distCorner > radius - 0.5
          ? Math.max(0, Math.min(255, Math.round((radius + 0.5 - distCorner) * 255)))
          : 255;

      // Rich developer royal blue gradient (#1d4ed8 -> #2563eb)
      let r = Math.round(29 + (37 - 29) * (1 - ny));
      let g = Math.round(78 + (99 - 78) * (1 - ny));
      let b = Math.round(216 + (235 - 216) * (1 - ny));

      // Crisp white "U" + utility spark dot inside
      const inLeftStem = nx >= 0.25 && nx <= 0.39 && ny >= 0.22 && ny <= 0.62;
      const inRightStem = nx >= 0.61 && nx <= 0.75 && ny >= 0.22 && ny <= 0.62;

      // Bottom U arc centered at (0.5, 0.58)
      const acx = nx - 0.5;
      const acy = ny - 0.58;
      const arcDist = Math.sqrt(acx * acx + acy * acy);
      const inBottomArc = ny >= 0.56 && arcDist <= 0.25 && arcDist >= 0.11;

      // Top-right accent terminal square
      const inAccentDot = nx >= 0.61 && nx <= 0.75 && ny >= 0.22 && ny <= 0.33;

      if (inLeftStem || inRightStem || inBottomArc) {
        if (inAccentDot) {
          // Crisp sky-cyan highlight on top right stem tip (#38bdf8 -> #ffffff)
          r = 191;
          g = 219;
          b = 254;
        } else {
          r = 255;
          g = 255;
          b = 255;
        }
      }

      raw[idx] = r;
      raw[idx + 1] = g;
      raw[idx + 2] = b;
      raw[idx + 3] = edgeAlpha;
    }
  }

  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8; // 8-bit depth
  ihdr[9] = 6; // RGBA color type
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  const compressed = zlib.deflateSync(raw, { level: 9 });

  return Buffer.concat([
    signature,
    makeChunk('IHDR', ihdr),
    makeChunk('IDAT', compressed),
    makeChunk('IEND', Buffer.alloc(0)),
  ]);
}

/**
 * Wraps a 32x32 PNG inside a valid .ICO container for legacy /favicon.ico requests
 */
export function generateFaviconIco(png32: Buffer): Buffer {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); // Reserved
  header.writeUInt16LE(1, 2); // ICO type
  header.writeUInt16LE(1, 4); // 1 image

  const dir = Buffer.alloc(16);
  dir[0] = 32; // width
  dir[1] = 32; // height
  dir[2] = 0; // palette
  dir[3] = 0; // reserved
  dir.writeUInt16LE(1, 4); // color planes
  dir.writeUInt16LE(32, 6); // bits per pixel
  dir.writeUInt32LE(png32.length, 8); // size
  dir.writeUInt32LE(22, 12); // offset (6 + 16)

  return Buffer.concat([header, dir, png32]);
}

export const ICON_SVG_CONTENT = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64">
  <defs>
    <linearGradient id="ub-grad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#2563eb" />
      <stop offset="100%" stop-color="#1d4ed8" />
    </linearGradient>
  </defs>
  <rect width="64" height="64" rx="14" fill="url(#ub-grad)" />
  <path d="M17 15h9v22c0 4.4 2.7 7 6 7s6-2.6 6-7V15h9v22c0 9.6-6.3 15.5-15 15.5S17 46.6 17 37V15z" fill="#ffffff" />
  <rect x="38" y="15" width="9" height="7" rx="1.5" fill="#93c5fd" />
</svg>
`;

export const WEB_MANIFEST_CONTENT = JSON.stringify(
  {
    name: 'UtilBox',
    short_name: 'UtilBox',
    description:
      '30 Free Online Tools for text formatting, social media creators, and everyday financial & date calculations. 100% client-side in your browser.',
    start_url: '/',
    scope: '/',
    display: 'standalone',
    background_color: '#f8fafc',
    theme_color: '#2563eb',
    icons: [
      {
        src: '/icon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
        purpose: 'any',
      },
      {
        src: '/favicon-16x16.png',
        sizes: '16x16',
        type: 'image/png',
      },
      {
        src: '/favicon-32x32.png',
        sizes: '32x32',
        type: 'image/png',
      },
      {
        src: '/favicon-48x48.png',
        sizes: '48x48',
        type: 'image/png',
      },
      {
        src: '/apple-touch-icon.png',
        sizes: '180x180',
        type: 'image/png',
      },
      {
        src: '/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'any maskable',
      },
      {
        src: '/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any maskable',
      },
    ],
  },
  null,
  2
);

export function writeIconsAndManifestsToDir(targetDir: string) {
  if (!fs.existsSync(targetDir)) {
    fs.mkdirSync(targetDir, { recursive: true });
  }

  fs.writeFileSync(path.join(targetDir, 'icon.svg'), ICON_SVG_CONTENT, 'utf-8');
  fs.writeFileSync(path.join(targetDir, 'favicon.svg'), ICON_SVG_CONTENT, 'utf-8');

  const png16 = generateBrandPng(16);
  const png32 = generateBrandPng(32);
  const png48 = generateBrandPng(48);
  const png180 = generateBrandPng(180);
  const png192 = generateBrandPng(192);
  const png512 = generateBrandPng(512);
  const ico = generateFaviconIco(png32);

  fs.writeFileSync(path.join(targetDir, 'favicon-16x16.png'), png16);
  fs.writeFileSync(path.join(targetDir, 'favicon-32x32.png'), png32);
  fs.writeFileSync(path.join(targetDir, 'favicon-48x48.png'), png48);
  fs.writeFileSync(path.join(targetDir, 'apple-touch-icon.png'), png180);
  fs.writeFileSync(path.join(targetDir, 'icon-192.png'), png192);
  fs.writeFileSync(path.join(targetDir, 'icon-512.png'), png512);
  fs.writeFileSync(path.join(targetDir, 'favicon.ico'), ico);

  fs.writeFileSync(
    path.join(targetDir, 'site.webmanifest'),
    WEB_MANIFEST_CONTENT,
    'utf-8'
  );
  fs.writeFileSync(
    path.join(targetDir, 'manifest.webmanifest'),
    WEB_MANIFEST_CONTENT,
    'utf-8'
  );
}

// Run immediately if executed directly
const publicDir = path.resolve(process.cwd(), 'public');
writeIconsAndManifestsToDir(publicDir);
