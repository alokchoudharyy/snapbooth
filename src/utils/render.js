import { applyFilter } from './filters';
export const PW = 560, PH = 420, PAD = 48, GAP = 26, FOOT = 130;
const cache = new Map();
export const clearCache = () => cache.clear();
const load = (src) => {
  if (!cache.has(src)) cache.set(src, new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; }));
  return cache.get(src);
};
// Turn captured photos into filtered canvases (filter is baked into pixels → ends up in JPG/PDF).
export async function prepare(photos, force) {
  try { await Promise.all(['40px Caveat', '40px Pacifico'].map((f) => document.fonts.load(f))); } catch { /* fallback fonts */ }
  return Promise.all(photos.map(async (p) => {
    const img = await load(p.src);
    const cv = document.createElement('canvas'); cv.width = img.width; cv.height = img.height;
    cv.getContext('2d').drawImage(img, 0, 0);
    return applyFilter(cv, force || p.filter);
  }));
}
export const stripSize = (n) => ({ W: PW + PAD * 2, H: PAD * 2 + n * PH + (n - 1) * GAP + FOOT });
export function rr(x, X, Y, w, h, r) {
  x.beginPath(); x.moveTo(X + r, Y); x.arcTo(X + w, Y, X + w, Y + h, r); x.arcTo(X + w, Y + h, X, Y + h, r);
  x.arcTo(X, Y + h, X, Y, r); x.arcTo(X, Y, X + w, Y, r); x.closePath();
}
function rng(s) { return () => { s |= 0; s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function fillBg(x, bg, W, H) {
  if (Array.isArray(bg)) { const g = x.createLinearGradient(0, 0, W, H); g.addColorStop(0, bg[0]); g.addColorStop(1, bg[1]); x.fillStyle = g; } else x.fillStyle = bg;
  x.fillRect(0, 0, W, H);
}
// o = { caption, date, decor, border: none|thin|thick|double, bg }
export function renderStrip(ds, t, o, scale = 1) {
  const n = ds.length, { W, H } = stripSize(n);
  const cv = document.createElement('canvas'); cv.width = Math.round(W * scale); cv.height = Math.round(H * scale);
  const x = cv.getContext('2d'); x.scale(scale, scale);
  fillBg(x, o.bg || t.bg, W, H);
  t.pattern?.(x, W, H);
  if (o.decor && t.glyphs?.length) {
    const R = rng(7); x.textAlign = 'center'; x.textBaseline = 'middle';
    for (let i = 0; i < 36; i++) {
      x.font = `${22 + R() * 26}px serif`; x.fillStyle = t.gc[i % t.gc.length]; x.globalAlpha = 0.55 + R() * 0.4;
      x.save(); x.translate(R() * W, R() * H); x.rotate((R() - 0.5) * 0.8); x.fillText(t.glyphs[i % t.glyphs.length], 0, 0); x.restore();
    }
    x.globalAlpha = 1;
  }
  ds.forEach((d, i) => {
    const X = PAD, Y = PAD + i * (PH + GAP), m = t.mat ? t.matW : 0;
    if (t.mat) { x.save(); x.shadowColor = 'rgba(0,0,0,.18)'; x.shadowBlur = 10; x.shadowOffsetY = 3; x.fillStyle = t.mat; rr(x, X - m, Y - m, PW + 2 * m, PH + 2 * m, t.radius + m / 2); x.fill(); x.restore(); }
    x.save(); rr(x, X, Y, PW, PH, t.radius); x.clip(); x.drawImage(d, X, Y, PW, PH); x.restore();
    if (o.border && o.border !== 'none') {
      x.strokeStyle = t.ink; x.lineWidth = o.border === 'thick' ? 8 : 3; rr(x, X, Y, PW, PH, t.radius); x.stroke();
      if (o.border === 'double') { x.lineWidth = 2; rr(x, X - 9, Y - 9, PW + 18, PH + 18, t.radius + 6); x.stroke(); }
    }
  });
  if (o.decor) t.over?.(x, W, H, n);
  const bottom = PAD + n * PH + (n - 1) * GAP; // bottom edge of last photo
  x.textAlign = 'center'; x.textBaseline = 'alphabetic';
  if (o.caption) {
    let fs = 50; x.fillStyle = t.ink;
    do { x.font = `${fs}px ${t.capFont || 'Caveat'}, cursive`; fs -= 2; } while (x.measureText(o.caption).width > W - 90 && fs > 18);
    x.fillText(o.caption, W / 2, bottom + 70);
  }
  if (o.date) {
    x.font = `22px ${t.dateFont || 'Fredoka'}, sans-serif`; x.fillStyle = t.dateColor || t.ink;
    x.fillText(new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }), W / 2, bottom + 108);
  }
  x.font = '18px Fredoka, sans-serif'; x.globalAlpha = 0.6; x.fillStyle = t.dateColor || t.ink; x.fillText('SnapBooth', W / 2, H - 18); x.globalAlpha = 1;
  return cv;
}
