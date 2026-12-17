// Bakes the portrait onto the page's paper colour, so the photo needs no CSS blend mode.
// Run: node scripts/make-portrait.mjs   (reads src/assets/gavin.png, writes src/assets/gavin-paper.png)
import sharp from 'sharp';
import { fileURLToPath } from 'node:url';

const PAPER = [236, 232, 224]; // keep in sync with --paper in src/styles/global.css
const input = fileURLToPath(new URL('../src/assets/gavin.png', import.meta.url));
const output = fileURLToPath(new URL('../src/assets/gavin-paper.png', import.meta.url));

const { data, info } = await sharp(input).removeAlpha().raw().toBuffer({ resolveWithObject: true });
const { width, height, channels } = info;

// Sample the top band (pure backdrop; the suit touches the other edges) to see how white it really is.
const sample = [];
const lum = (i) => (data[i] + data[i + 1] + data[i + 2]) / 3;
const bandRows = Math.floor(height * 0.25);
for (let y = 0; y < bandRows; y++) {
  for (let x = 0; x < width; x++) sample.push(lum((y * width + x) * channels));
}
sample.sort((a, b) => a - b);
const pct = (p) => sample[Math.floor((sample.length - 1) * p)];
// A low percentile pushes nearly all of the backdrop to pure white without touching the subject.
const bg = Math.min(255, Math.max(225, pct(0.02)));
console.log(`size ${width}x${height}, backdrop luminance p2=${pct(0.02)} p50=${pct(0.5)} max=${sample[sample.length - 1]}, using bg=${bg}`);

const out = Buffer.alloc(width * height * 3);
for (let p = 0, i = 0, o = 0; p < width * height; p++, i += channels, o += 3) {
  const g = Math.min(1, lum(i) / bg); // 1 = backdrop white
  out[o] = Math.round(g * PAPER[0]);
  out[o + 1] = Math.round(g * PAPER[1]);
  out[o + 2] = Math.round(g * PAPER[2]);
}

await sharp(out, { raw: { width, height, channels: 3 } }).png({ compressionLevel: 9 }).toFile(output);
console.log('wrote src/assets/gavin-paper.png');
