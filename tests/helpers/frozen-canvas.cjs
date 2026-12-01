/* eslint-disable @typescript-eslint/no-require-imports -- Node test helper. */
'use strict';
// Synthetic test inputs drawn with text, gradients or anti-aliasing come out slightly different on different
// CPUs (the canvas rasterizer picks SIMD paths per machine). Tests that depend on exact input pixels load a
// lossless PNG of the input instead, so every machine sees identical pixels.
// Regenerate deliberately with: HIJYENLAB_FREEZE_FIXTURES=1 node tests/<test>.test.cjs
const fs = require('node:fs'), path = require('node:path'), zlib = require('node:zlib'), { createCanvas, ImageData } = require('@napi-rs/canvas');
const DIR = path.join(__dirname, '..', 'fixtures', 'frozen');
function frozenCanvas(key, draw) {
  if (!/^[a-z0-9-]+$/.test(key)) throw Error('Invalid frozen fixture key: ' + key);
  const file = path.join(DIR, key + '.png');
  if (process.env.HIJYENLAB_FREEZE_FIXTURES === '1') {
    const c = draw(), d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data;
    for (let i = 3; i < d.length; i += 4) if (d[i] !== 255) throw Error('Frozen fixtures must be fully opaque: ' + key);
    fs.mkdirSync(DIR, { recursive: true }); fs.writeFileSync(file, c.toBuffer('image/png'));
    return c;
  }
  if (!fs.existsSync(file)) throw Error('Frozen fixture missing: ' + key + ' (run with HIJYENLAB_FREEZE_FIXTURES=1 on the reference machine)');
  const { width, height, rgba } = decodePng(fs.readFileSync(file));
  const c = createCanvas(width, height); c.getContext('2d').putImageData(new ImageData(rgba, width, height), 0, 0);
  return c;
}
// Minimal synchronous PNG reader for the 8-bit RGB/RGBA, non-interlaced files written above.
function decodePng(buf) {
  if (buf.readUInt32BE(0) !== 0x89504e47) throw Error('not a PNG');
  let off = 8, width = 0, height = 0, type = 0; const idat = [];
  while (off < buf.length) {
    const len = buf.readUInt32BE(off), kind = buf.toString('ascii', off + 4, off + 8), data = buf.subarray(off + 8, off + 8 + len);
    if (kind === 'IHDR') { width = data.readUInt32BE(0); height = data.readUInt32BE(4); type = data[9]; if (data[8] !== 8 || data[12] !== 0 || (type !== 2 && type !== 6)) throw Error('unsupported PNG layout'); }
    else if (kind === 'IDAT') idat.push(data); else if (kind === 'IEND') break;
    off += 12 + len;
  }
  const bpp = type === 6 ? 4 : 3, stride = width * bpp, raw = zlib.inflateSync(Buffer.concat(idat)), px = Buffer.alloc(stride * height);
  for (let y = 0; y < height; y++) {
    const f = raw[y * (stride + 1)], src = y * (stride + 1) + 1, dst = y * stride;
    for (let i = 0; i < stride; i++) {
      const a = i >= bpp ? px[dst + i - bpp] : 0, b = y ? px[dst - stride + i] : 0, c = i >= bpp && y ? px[dst - stride + i - bpp] : 0, x = raw[src + i];
      let v;
      if (f === 0) v = x; else if (f === 1) v = x + a; else if (f === 2) v = x + b; else if (f === 3) v = x + ((a + b) >> 1);
      else if (f === 4) { const p = a + b - c, pa = Math.abs(p - a), pb = Math.abs(p - b), pc = Math.abs(p - c); v = x + (pa <= pb && pa <= pc ? a : pb <= pc ? b : c); }
      else throw Error('bad PNG filter');
      px[dst + i] = v & 255;
    }
  }
  const rgba = new Uint8ClampedArray(width * height * 4);
  for (let p = 0; p < width * height; p++) { rgba[p * 4] = px[p * bpp]; rgba[p * 4 + 1] = px[p * bpp + 1]; rgba[p * 4 + 2] = px[p * bpp + 2]; rgba[p * 4 + 3] = bpp === 4 ? px[p * bpp + 3] : 255; }
  return { width, height, rgba };
}
// Text rendering is the usual CPU-dependent part. After installFrozenText(), every fillText call in the test
// process replaces the whole canvas with the frozen result keyed by (canvas pixels before, text, font, colour,
// position). The canvas before the text must itself be deterministic (flat fills, axis-aligned rectangles).
const crypto = require('node:crypto');
function installFrozenText(tag) {
  const proto = Object.getPrototypeOf(createCanvas(1, 1).getContext('2d'));
  if (proto.__frozenText) return; const original = proto.fillText; proto.__frozenText = true;
  proto.fillText = function (text, x, y, maxWidth) {
    const c = this.canvas, before = this.getImageData(0, 0, c.width, c.height).data;
    const key = tag + '-text-' + crypto.createHash('sha256').update(before).update(JSON.stringify([String(text), x, y, maxWidth ?? null, this.font, String(this.fillStyle), this.textAlign, this.textBaseline])).digest('hex').slice(0, 16);
    const frozen = frozenCanvas(key, () => { original.call(this, text, x, y, maxWidth); return c; });
    if (frozen !== c) this.putImageData(frozen.getContext('2d').getImageData(0, 0, c.width, c.height), 0, 0);
  };
}
module.exports = { frozenCanvas, installFrozenText };
