// Grab a 4:3 frame (mirrored for the front camera so it matches the preview). Kept in memory only.
export function grabFrame(video, mirror) {
  if (!video || !video.videoWidth) return null;
  const W = 960, H = 720;
  const cv = document.createElement('canvas');
  cv.width = W; cv.height = H;
  const x = cv.getContext('2d');
  const vw = video.videoWidth, vh = video.videoHeight;
  let sw = vw, sh = (vw * 3) / 4;
  if (sh > vh) { sh = vh; sw = (vh * 4) / 3; }
  if (mirror) { x.translate(W, 0); x.scale(-1, 1); }
  x.drawImage(video, (vw - sw) / 2, (vh - sh) / 2, sw, sh, 0, 0, W, H);
  return cv.toDataURL('image/jpeg', 0.92);
}
let ac;
const audio = () => (ac = ac || new (window.AudioContext || window.webkitAudioContext)());
export function unlockAudio() { try { audio().resume(); } catch { /* ignore */ } }
export function shutter() {
  try {
    const a = audio(); const len = a.sampleRate * 0.14;
    const buf = a.createBuffer(1, len, a.sampleRate); const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3);
    const s = a.createBufferSource(); s.buffer = buf; s.connect(a.destination); s.start();
  } catch { /* sound is optional */ }
}
