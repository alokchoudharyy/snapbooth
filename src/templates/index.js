import { PAD, PW, PH, GAP, rr } from '../utils/render';

const dots = (col, r, step) => (x, W, H) => {
  x.fillStyle = col;
  for (let i = step / 2; i < W; i += step) [10, H - 10].forEach((y) => { x.beginPath(); x.arc(i, y, r, 0, 7); x.fill(); });
  for (let j = step / 2; j < H; j += step) [10, W - 10].forEach((xx) => { x.beginPath(); x.arc(xx, j, r, 0, 7); x.fill(); });
};
const corners = (g, col, s = 44) => (x, W, H, n) => {
  x.font = `${s}px serif`; x.fillStyle = col; x.textAlign = 'center'; x.textBaseline = 'middle';
  const y0 = PAD, y1 = PAD + (n - 1) * (PH + GAP) + PH;
  [[PAD, y0], [PAD + PW, y0], [PAD, y1], [PAD + PW, y1]].forEach(([a, b]) => x.fillText(g, a, b));
};
const tape = (x, W, H, n) => {
  for (let i = 0; i < n; i++) {
    x.save(); x.translate(W / 2 + (i % 2 ? 90 : -90), PAD + i * (PH + GAP) - 2); x.rotate(i % 2 ? 0.12 : -0.1);
    x.fillStyle = i % 2 ? 'rgba(168,214,200,.8)' : 'rgba(248,190,215,.8)'; x.fillRect(-55, -14, 110, 30);
    x.fillStyle = 'rgba(255,255,255,.4)'; for (let k = -50; k < 50; k += 12) x.fillRect(k, -14, 5, 30);
    x.restore();
  }
  corners('🌼', '#000', 52)(x, W, H, n);
};

export const TEMPLATES = [
  { id: 'classic', name: 'Classic White', bg: '#ffffff', ink: '#39323B', radius: 4, mat: null, glyphs: [],
    pattern: (x, W, H) => { x.strokeStyle = '#e4dfe5'; x.lineWidth = 2; x.strokeRect(14, 14, W - 28, H - 28); } },
  { id: 'floral', name: 'Pink Floral', bg: '#F8DCE8', ink: '#9b3a62', radius: 18, mat: '#fff', matW: 10,
    glyphs: ['✿', '❀', '♥', '✾'], gc: ['#f08fb4', '#fff', '#e0679a', '#fbb6d0'], pattern: dots('#fff', 5, 22), over: corners('✿', '#e0679a', 54) },
  { id: 'korean', name: 'Korean Aesthetic', bg: ['#dbe8ff', '#e9e1fa'], ink: '#5b5a86', radius: 14, mat: '#fff', matW: 8,
    glyphs: ['✦', '♡', '☁', '✧'], gc: ['#fff', '#b9c8f2', '#cdbff0'],
    pattern: (x, W, H) => { x.setLineDash([10, 8]); x.strokeStyle = '#fff'; x.lineWidth = 3; rr(x, 14, 14, W - 28, H - 28, 28); x.stroke(); x.setLineDash([]); },
    over: corners('♡', '#8e9be0', 44) },
  { id: 'vintage', name: 'Vintage Film', bg: ['#4a3123', '#7a5238'], ink: '#f3e6cf', radius: 3, mat: '#15100c', matW: 8, glyphs: [],
    dateColor: '#f0a64a', dateFont: 'Courier New',
    pattern: (x, W, H) => { x.fillStyle = '#17110d'; x.fillRect(0, 0, 38, H); x.fillRect(W - 38, 0, 38, H); x.fillStyle = '#f3e6cf';
      for (let y = 14; y < H; y += 34) { rr(x, 11, y, 16, 22, 4); x.fill(); rr(x, W - 27, y, 16, 22, 4); x.fill(); } } },
  { id: 'bw', name: 'Black & White', bg: '#ffffff', ink: '#111111', radius: 0, mat: '#111', matW: 8, glyphs: [], force: 'bw',
    pattern: (x, W, H) => { x.fillStyle = '#111'; x.fillRect(0, 0, W, 12); x.fillRect(0, H - 12, W, 12); } },
  { id: 'scrapbook', name: 'Cute Scrapbook', bg: '#FFF3E0', ink: '#7a4b3a', radius: 3, mat: '#fff', matW: 12,
    glyphs: ['🌸', '⭐', '💛', '✏️', '🌼'], gc: ['#000'],
    pattern: (x, W, H) => { x.strokeStyle = '#f2dcc0'; x.lineWidth = 1; for (let i = 0; i < W; i += 28) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, H); x.stroke(); } for (let j = 0; j < H; j += 28) { x.beginPath(); x.moveTo(0, j); x.lineTo(W, j); x.stroke(); } },
    over: tape },
  { id: 'lavender', name: 'Lavender Dream', bg: ['#E9E1FA', '#c9b8f0'], ink: '#4d3d7a', radius: 16, mat: '#fff', matW: 8,
    glyphs: ['✦', '✧', '★', '✨'], gc: ['#fff', '#a48be0', '#f8dce8'], over: corners('✦', '#fff', 50),
    pattern: (x, W, H) => { x.strokeStyle = 'rgba(255,255,255,.8)'; x.lineWidth = 3; rr(x, 12, 12, W - 24, H - 24, 22); x.stroke(); } },
  { id: 'hearts', name: 'Romantic Hearts', bg: ['#ffe0ea', '#ffb3c8'], ink: '#b0153f', radius: 24, mat: '#fff', matW: 10,
    glyphs: ['♥', '♡', '💖', '💗'], gc: ['#e2335d', '#ff6b8b', '#fff'], over: corners('♥', '#e2335d', 58) },
];
export const getTemplate = (id) => TEMPLATES.find((t) => t.id === id) || TEMPLATES[0];
