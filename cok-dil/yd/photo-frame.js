(function (root) {
  'use strict';
  const MIN = 0.04;
  const DEFAULT_RECT = Object.freeze({ x0: 0.2, y0: 0.2, x1: 0.8, y1: 0.8 });
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  function moveCorner(r, corner, x, y) {
    const n = { x0: r.x0, y0: r.y0, x1: r.x1, y1: r.y1 };
    if (corner.includes('w')) n.x0 = clamp(x, 0, r.x1 - MIN); else n.x1 = clamp(x, r.x0 + MIN, 1);
    if (corner.includes('n')) n.y0 = clamp(y, 0, r.y1 - MIN); else n.y1 = clamp(y, r.y0 + MIN, 1);
    return n;
  }
  function moveRect(r, dx, dy) {
    const w = r.x1 - r.x0, h = r.y1 - r.y0, x0 = clamp(r.x0 + dx, 0, 1 - w), y0 = clamp(r.y0 + dy, 0, 1 - h);
    return { x0, y0, x1: x0 + w, y1: y0 + h };
  }
  const rotateRect = r => ({ x0: 1 - r.y1, y0: r.x0, x1: 1 - r.y0, y1: r.x1 });
  const turnShift = (turns, width, height) => [[0, 0], [width, 0], [width, height], [0, height]][turns % 4];
  function fromPoints(a, b) {
    if (Math.abs(a.x - b.x) < MIN || Math.abs(a.y - b.y) < MIN) return null;
    return { x0: clamp(Math.min(a.x, b.x), 0, 1), y0: clamp(Math.min(a.y, b.y), 0, 1), x1: clamp(Math.max(a.x, b.x), 0, 1), y1: clamp(Math.max(a.y, b.y), 0, 1) };
  }
  function keyStep(key, shift) {
    const s = shift ? 0.05 : 0.01;
    return { ArrowLeft: [-s, 0], ArrowRight: [s, 0], ArrowUp: [0, -s], ArrowDown: [0, s] }[key] || null;
  }
  function pixelBox(r, width, height) {
    const sx = Math.round(r.x0 * width), sy = Math.round(r.y0 * height);
    return { sx, sy, sw: Math.max(1, Math.round((r.x1 - r.x0) * width)), sh: Math.max(1, Math.round((r.y1 - r.y0) * height)) };
  }
  const api = Object.freeze({ MIN, DEFAULT_RECT, moveCorner, moveRect, rotateRect, turnShift, fromPoints, keyStep, pixelBox });
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.PhotoFrame = api;
})(typeof window !== 'undefined' ? window : globalThis);
