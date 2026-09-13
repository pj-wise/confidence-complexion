/* Run with: npm i --no-save sharp && node scripts/build-logo-assets.cjs */
/* One-off: strips the checkerboard baked into logo-vectorMock.png and derives
   the transparent logo, the circular mark, and the favicons. */
const sharp = require('sharp');

const SRC = 'src/assets/logo-vectorMock.png';
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const ramp = (v, a, b) => clamp((v - a) / (b - a), 0, 1);

(async () => {
  const { data, info } = await sharp(SRC).raw().toBuffer({ resolveWithObject: true });
  const W = info.width, H = info.height, C = info.channels;

  // The mock bakes a 10px transparency checker: bright ~(200,201,203), dark ~(142,143,145).
  const BG = [[200, 201, 203], [142, 143, 145]];
  const alpha = new Float32Array(W * H);

  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const i = (y * W + x) * C;
      const r = data[i], g = data[i + 1], b = data[i + 2];
      const chroma = Math.max(r, g, b) - Math.min(r, g, b);
      const lum = (r + g + b) / 3;
      // the art is gold (chromatic) and the checker is grey; the sparkle core is near-white.
      let a = Math.max(ramp(chroma, 6, 26), ramp(lum, 214, 238));
      a = clamp(a * 1.25, 0, 1);
      alpha[y * W + x] = a < 0.18 ? 0 : a;
    }
  }

  // drop isolated specks left over from the checker's compression noise
  const cleaned = new Float32Array(alpha);
  for (let y = 1; y < H - 1; y++) {
    for (let x = 1; x < W - 1; x++) {
      const p = y * W + x;
      if (!alpha[p]) continue;
      let peak = 0;
      for (let dy = -1; dy <= 1; dy++)
        for (let dx = -1; dx <= 1; dx++)
          if (dx || dy) peak = Math.max(peak, alpha[p + dy * W + dx]);
      if (peak < 0.3) cleaned[p] = 0;
    }
  }

  const out = Buffer.alloc(W * H * 4);
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const p = y * W + x, i = p * C, o = p * 4;
      const a = cleaned[p];
      const bg = BG[(Math.floor(x / 10) + Math.floor(y / 10)) % 2];
      const ae = Math.max(a, 0.3); // un-mixing is unstable as alpha approaches 0
      for (let ch = 0; ch < 3; ch++)
        out[o + ch] = clamp(Math.round((data[i + ch] - (1 - ae) * bg[ch]) / ae), 0, 255);
      out[o + 3] = Math.round(a * 255);
    }
  }

  const raw = { raw: { width: W, height: H, channels: 4 } };

  // row/column coverage -> art bbox, and the gap between the roundel and the tagline
  const rows = new Array(H).fill(0), cols = new Array(W).fill(0);
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++)
      if (cleaned[y * W + x] > 0.1) { rows[y]++; cols[x]++; }

  const first = (arr) => arr.findIndex(v => v > 2);
  const last = (arr) => arr.length - 1 - [...arr].reverse().findIndex(v => v > 2);
  const top = first(rows), bottom = last(rows), left = first(cols), right = last(cols);

  let gap = null, run = 0;
  for (let y = top; y <= bottom; y++) {
    if (rows[y] <= 2) run++;
    else { if (run > 12 && y > (top + bottom) / 2) { gap = [y - run, y]; break; } run = 0; }
  }
  console.log('bbox', { top, bottom, left, right }, 'gap', gap);

  const markBottom = gap ? gap[0] : bottom;
  const markBox = { left, top, width: right - left + 1, height: markBottom - top + 1 };

  // 1. full lockup, trimmed
  await sharp(out, raw)
    .extract({ left, top, width: right - left + 1, height: bottom - top + 1 })
    .resize({ width: 1100, withoutEnlargement: true })
    .png({ compressionLevel: 9, palette: false })
    .toFile('src/assets/logo-lockup.png');

  // 2. the roundel on its own, squared up, for small placements
  const side = Math.max(markBox.width, markBox.height);
  const mark = await sharp(out, raw).extract(markBox).png().toBuffer();
  const squared = await sharp({ create: { width: side, height: side, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
    .composite([{ input: mark, gravity: 'center' }])
    .png()
    .toBuffer();
  await sharp(squared)
    .resize(720)
    .png({ compressionLevel: 9 })
    .toFile('src/assets/logo-mark.png');

  // 3. favicons: the roundel inset on the site's ink, so it reads on light and dark tab bars
  const markPng = await sharp('src/assets/logo-mark.png').resize(452).png().toBuffer();
  await sharp({ create: { width: 512, height: 512, channels: 4, background: '#0a0a0a' } })
    .composite([{ input: markPng, gravity: 'center' }])
    .png({ compressionLevel: 9 })
    .toFile('src/app/icon.png');

  const appleMark = await sharp('src/assets/logo-mark.png').resize(156).png().toBuffer();
  await sharp({ create: { width: 180, height: 180, channels: 4, background: '#0a0a0a' } })
    .composite([{ input: appleMark, gravity: 'center' }])
    .png({ compressionLevel: 9 })
    .toFile('src/app/apple-icon.png');

  for (const f of ['src/assets/logo-lockup.png', 'src/assets/logo-mark.png', 'src/app/icon.png', 'src/app/apple-icon.png']) {
    const m = await sharp(f).metadata();
    console.log(f, m.width + 'x' + m.height, (require('fs').statSync(f).size / 1024).toFixed(0) + 'kb');
  }
})();
