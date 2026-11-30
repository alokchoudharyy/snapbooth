import { renderStrip } from './render';
const cache = {};
function placeholder(i) {
  const c = document.createElement('canvas'); c.width = 280; c.height = 210; const x = c.getContext('2d');
  const P = [['#f9c5d8', '#e9e1fa'], ['#d8e6ff', '#f8dce8'], ['#fde7c7', '#f8dce8'], ['#d6f0e4', '#e9e1fa']][i % 4];
  const g = x.createLinearGradient(0, 0, 280, 210); g.addColorStop(0, P[0]); g.addColorStop(1, P[1]);
  x.fillStyle = g; x.fillRect(0, 0, 280, 210); x.fillStyle = 'rgba(57,50,59,.35)';
  x.beginPath(); x.arc(140, 90, 36, 0, 7); x.fill(); x.beginPath(); x.ellipse(140, 205, 70, 60, 0, 0, 7); x.fill();
  return c;
}
export function getThumb(t, scale = 0.3) {
  const k = t.id + scale;
  if (!cache[k]) cache[k] = renderStrip([0, 1, 2, 3].map(placeholder), t, { decor: true, border: 'thin', caption: 'SnapBooth', date: true }, scale).toDataURL();
  return cache[k];
}
