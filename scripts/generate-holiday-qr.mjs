// Makes the three SPI Holiday Program 2026 QR codes (SVG for print, PNG for screens).
// Run with: npm run holiday:qr
// The addresses come from QR_TARGETS in src/features/holiday/content.ts, so the QR codes and the website never disagree.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import QRCode from 'qrcode';
import { transform } from 'esbuild';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const source = fs.readFileSync(path.join(root, 'src/features/holiday/content.ts'), 'utf8');
const { code } = await transform(source, { loader: 'ts', format: 'esm' });
const { QR_TARGETS } = await import(`data:text/javascript;base64,${Buffer.from(code).toString('base64')}`);

const out = path.join(root, 'public/assets/holiday-2026/qr');
fs.mkdirSync(out, { recursive: true });

// High error correction and a 4-module quiet zone keep the code readable on a printed poster.
const options = { errorCorrectionLevel: 'H', margin: 4, color: { dark: '#041A5A', light: '#FFFFFF' } };

for (const target of QR_TARGETS) {
  fs.writeFileSync(path.join(out, `${target.filename}.svg`), await QRCode.toString(target.url, { ...options, type: 'svg' }));
  await QRCode.toFile(path.join(out, `${target.filename}.png`), target.url, { ...options, width: 1200 });
  console.log(`${target.filename}  ->  ${target.url}`);
}
