function save(blob, name) {
  const url = URL.createObjectURL(blob); const a = document.createElement('a');
  a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}
export function exportJpg(canvas) {
  return new Promise((ok, no) => canvas.toBlob((b) => { if (!b) return no(new Error('Could not create image')); save(b, 'SnapBooth-Memories.jpg'); ok(); }, 'image/jpeg', 0.95));
}
export async function exportPdf(canvas) {
  const { jsPDF } = await import('jspdf'); // loaded only when needed
  const w = 90, h = (w * canvas.height) / canvas.width; // page = strip aspect ratio → no distortion
  const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: [w, h] });
  pdf.addImage(canvas.toDataURL('image/jpeg', 0.95), 'JPEG', 0, 0, w, h);
  pdf.save('SnapBooth-Memories.pdf');
}
