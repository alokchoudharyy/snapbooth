export const FILTERS = [
  ['original', 'Original'], ['bw', 'Black & White'], ['vintage', 'Vintage'], ['sepia', 'Sepia'],
  ['warm', 'Warm'], ['cool', 'Cool'], ['pink', 'Soft Pink'], ['grain', 'Film Grain'],
];
// Pixel-level processing (works on Safari/iOS too, unlike ctx.filter) – so exports contain the filter.
export function applyFilter(canvas, name) {
  if (!name || name === 'original') return canvas;
  const ctx = canvas.getContext('2d');
  const img = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const d = img.data;
  for (let i = 0; i < d.length; i += 4) {
    let r = d[i], g = d[i + 1], b = d[i + 2];
    const l = 0.299 * r + 0.587 * g + 0.114 * b;
    switch (name) {
      case 'bw': r = g = b = (l - 128) * 1.15 + 128; break;
      case 'sepia': r = l * 1.07 + 18; g = l * 0.88 + 6; b = l * 0.66; break;
      case 'vintage': r = (r * 0.9 + l * 0.1 + 28 - 128) * 0.88 + 128; g = (g * 0.88 + l * 0.1 + 12 - 128) * 0.88 + 128; b = (b * 0.7 + l * 0.1 + 10 - 128) * 0.88 + 138; break;
      case 'warm': r = r * 1.1 + 12; g = g * 1.02 + 4; b = b * 0.88; break;
      case 'cool': r *= 0.9; g += 4; b = b * 1.12 + 12; break;
      case 'pink': r = r * 0.9 + 40; g = g * 0.9 + 14; b = b * 0.92 + 34; break;
      case 'grain': { const n = (Math.random() - 0.5) * 60; r = r * 0.9 + l * 0.1 + n; g = g * 0.9 + l * 0.1 + n; b = b * 0.9 + l * 0.1 + n; break; }
      default: break;
    }
    d[i] = r < 0 ? 0 : r > 255 ? 255 : r; d[i + 1] = g < 0 ? 0 : g > 255 ? 255 : g; d[i + 2] = b < 0 ? 0 : b > 255 ? 255 : b;
  }
  ctx.putImageData(img, 0, 0);
  return canvas;
}
