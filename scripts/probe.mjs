import * as mupdf from 'mupdf';
import fs from 'fs';
const doc = mupdf.Document.openDocument(fs.readFileSync('src/assets/LOGO-VECTOR.pdf'), 'application/pdf');
const page = doc.loadPage(0);

// high-res RGBA render
const scale = 1024 / 2160;
const pix = page.toPixmap(mupdf.Matrix.scale(scale, scale), mupdf.ColorSpace.DeviceRGB, true, true);
fs.mkdirSync('scripts/tmp', { recursive: true });
fs.writeFileSync('scripts/tmp/pdf-1024.png', pix.asPNG());
console.log('png written', pix.getWidth(), pix.getHeight(), 'alpha:', pix.getAlpha());

// try SVG
try {
  const buf = new mupdf.Buffer();
  const w = new mupdf.DocumentWriter(buf, 'svg', '');
  const dev = w.beginPage(page.getBounds());
  page.run(dev, mupdf.Matrix.identity);
  w.endPage();
  w.close();
  const svg = buf.asString();
  fs.writeFileSync('scripts/tmp/logo.svg', svg);
  console.log('svg bytes', svg.length, '| <image> tags:', (svg.match(/<image/g) || []).length, '| <path> tags:', (svg.match(/<path/g) || []).length);
} catch (e) {
  console.log('svg failed:', e.message);
}
