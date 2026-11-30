import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Camera, Download, FileText, Loader2 } from 'lucide-react';
import { FILTERS } from '../utils/filters';
import { prepare, renderStrip } from '../utils/render';
import { exportJpg, exportPdf } from '../utils/export';
import { TEMPLATES, getTemplate } from '../templates';
import { getThumb } from '../utils/thumbs';

const BORDERS = [['none', 'No border'], ['thin', 'Thin'], ['thick', 'Thick'], ['double', 'Double']];
const Toggle = ({ label, checked, onChange }) => (
  <label className="flex min-h-[44px] cursor-pointer items-center gap-2"><input type="checkbox" className="h-5 w-5 accent-ink" checked={checked} onChange={(e) => onChange(e.target.checked)} />{label}</label>
);

export default function Editor({ photos, setPhotos, onRetake, locked }) {
  const [tid, setTid] = useState('floral');
  const [caption, setCaption] = useState('Little Moments');
  const [date, setDate] = useState(true);
  const [decor, setDecor] = useState(true);
  const [border, setBorder] = useState('thin');
  const [bg, setBg] = useState('');
  const [sel, setSel] = useState(0);
  const [scope, setScope] = useState('one');
  const [ds, setDs] = useState([]);
  const [busy, setBusy] = useState('');
  const [err, setErr] = useState('');
  const cvs = useRef(null);
  const tpl = getTemplate(tid);
  const thumbs = useMemo(() => TEMPLATES.map((t) => getThumb(t, 0.28)), []);

  useEffect(() => { let dead = false; prepare(photos, tpl.force).then((r) => !dead && setDs(r)).catch(() => setErr('Could not process the photos.')); return () => { dead = true; }; }, [photos, tpl.force]);
  useEffect(() => {
    if (!ds.length || !cvs.current) return;
    const c = renderStrip(ds, tpl, { caption, date, decor, border, bg }, 0.8);
    cvs.current.width = c.width; cvs.current.height = c.height; cvs.current.getContext('2d').drawImage(c, 0, 0);
  }, [ds, tpl, caption, date, decor, border, bg]);

  const setFilter = (f) => setPhotos((p) => p.map((ph, i) => (scope === 'all' || i === sel ? { ...ph, filter: f } : ph)));
  const move = (i, d) => setPhotos((p) => { const n = [...p]; [n[i], n[i + d]] = [n[i + d], n[i]]; return n; });
  const download = async (kind) => {
    setBusy(kind); setErr('');
    try { const c = renderStrip(ds, tpl, { caption, date, decor, border, bg }, 2); await (kind === 'jpg' ? exportJpg(c) : exportPdf(c)); }
    catch (e) { setErr(`Download failed: ${e.message}. Please try again.`); } finally { setBusy(''); }
  };
  const cur = photos[sel]?.filter || 'original';

  return (
    <div className="mx-auto mt-10 grid max-w-6xl gap-6 lg:grid-cols-[minmax(280px,380px)_1fr]">
      <div className="lg:sticky lg:top-20 lg:self-start">
        <div className="card bg-lav p-4">
          <canvas ref={cvs} className="mx-auto h-auto max-h-[80vh] w-full max-w-[340px] rounded-md shadow-soft" aria-label="Photo strip preview" />
          <p className="mt-3 text-center text-sm">{photos.length < 5 ? `Preview of ${photos.length} photos. The fifth is added when captured.` : 'Your finished strip'}</p>
        </div>
      </div>
      <div className="space-y-5">
        <section className="card">
          <h2 className="mb-3 text-lg font-semibold">Your photos</h2>
          <div className="grid grid-cols-5 gap-2">
            {photos.map((p, i) => (
              <div key={p.id} className="text-center">
                <button onClick={() => setSel(i)} className={`block aspect-[4/3] w-full overflow-hidden rounded-xl ${sel === i ? 'ring-2 ring-ink' : ''}`} aria-label={`Select photo ${i + 1}`}><img src={p.src} alt="" className="h-full w-full object-cover" /></button>
                <div className="mt-1 flex justify-center gap-0.5">
                  <button className="rounded-full p-1.5 hover:bg-pink disabled:opacity-30" disabled={i === 0} onClick={() => move(i, -1)} aria-label="Move earlier"><ArrowLeft size={16} /></button>
                  <button className="rounded-full p-1.5 hover:bg-pink disabled:opacity-30" disabled={locked} onClick={() => onRetake(i)} aria-label={`Retake photo ${i + 1}`}><Camera size={16} /></button>
                  <button className="rounded-full p-1.5 hover:bg-pink disabled:opacity-30" disabled={i === photos.length - 1} onClick={() => move(i, 1)} aria-label="Move later"><ArrowRight size={16} /></button>
                </div>
              </div>
            ))}
          </div>
        </section>
        <section className="card">
          <h2 className="mb-3 text-lg font-semibold">Filters</h2>
          <div className="mb-3 flex flex-wrap gap-2">
            <button className={`chip ${scope === 'one' ? 'chip-on' : ''}`} onClick={() => setScope('one')}>Photo {sel + 1} only</button>
            <button className={`chip ${scope === 'all' ? 'chip-on' : ''}`} onClick={() => setScope('all')}>All photos</button>
          </div>
          <div className="flex flex-wrap gap-2">
            {FILTERS.map(([k, label]) => <button key={k} className={`chip ${scope === 'one' && cur === k ? 'chip-on' : ''}`} onClick={() => setFilter(k)}>{label}</button>)}
          </div>
          {tpl.force && <p className="mt-2 text-sm">The {tpl.name} template always uses black &amp; white photos.</p>}
        </section>
        <section className="card">
          <h2 className="mb-3 text-lg font-semibold">Template</h2>
          <div className="-mx-1 flex gap-3 overflow-x-auto px-1 pb-2">
            {TEMPLATES.map((t, i) => (
              <button key={t.id} onClick={() => { setTid(t.id); setBg(''); }} className={`w-20 shrink-0 rounded-xl p-1.5 text-xs transition ${tid === t.id ? 'bg-pink ring-2 ring-ink' : 'hover:bg-lav'}`}>
                <img src={thumbs[i]} alt="" className="w-full rounded" /><span className="mt-1 block">{t.name}</span>
              </button>
            ))}
          </div>
        </section>
        <section className="card space-y-3">
          <h2 className="text-lg font-semibold">Customize</h2>
          <input value={caption} maxLength={40} onChange={(e) => setCaption(e.target.value)} placeholder="Add a caption" aria-label="Caption" className="min-h-[48px] w-full rounded-2xl border-2 border-lav px-4 focus:border-ink focus:outline-none" />
          <div className="flex flex-wrap gap-x-6"><Toggle label="Show date" checked={date} onChange={setDate} /><Toggle label="Decorations" checked={decor} onChange={setDecor} /></div>
          <div className="flex flex-wrap gap-2">{BORDERS.map(([k, l]) => <button key={k} className={`chip ${border === k ? 'chip-on' : ''}`} onClick={() => setBorder(k)}>{l}</button>)}</div>
          <div className="flex items-center gap-3"><label htmlFor="bg">Background colour</label>
            <input id="bg" type="color" value={bg || '#ffffff'} onChange={(e) => setBg(e.target.value)} className="h-10 w-14 cursor-pointer rounded-lg border-0 bg-transparent" />
            {bg && <button className="chip" onClick={() => setBg('')}>Reset</button>}</div>
        </section>
        <section className="card bg-pink">
          <div className="flex flex-wrap gap-3">
            <button className="btn-primary" disabled={!ds.length || !!busy} onClick={() => download('jpg')}>{busy === 'jpg' ? <Loader2 className="animate-spin" size={18} /> : <Download size={18} />} Download JPG</button>
            <button className="btn-soft" disabled={!ds.length || !!busy} onClick={() => download('pdf')}>{busy === 'pdf' ? <Loader2 className="animate-spin" size={18} /> : <FileText size={18} />} Download PDF</button>
          </div>
          {err && <p className="mt-3 text-sm text-red-800" role="alert">{err}</p>}
          <p className="mt-3 text-sm">Exports are made on your device. Nothing is uploaded.</p>
        </section>
      </div>
    </div>
  );
}
