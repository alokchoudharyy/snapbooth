import { useMemo } from 'react';
import { Camera, Timer, Wand2, Download, ShieldCheck, Sparkles } from 'lucide-react';
import { TEMPLATES, getTemplate } from '../templates';
import { getThumb } from '../utils/thumbs';

function Hero({ start }) {
  const strips = useMemo(() => ['floral', 'scrapbook', 'korean'].map((id) => getThumb(getTemplate(id), 0.42)), []);
  return (
    <section className="relative mx-auto grid max-w-6xl items-center gap-10 overflow-hidden px-4 py-12 md:grid-cols-2 md:py-20">
      <span className="absolute left-4 top-6 animate-float text-3xl" aria-hidden>✦</span>
      <span className="absolute bottom-10 right-8 animate-float text-4xl" aria-hidden>♡</span>
      <div>
        <h1 className="font-display text-4xl leading-tight sm:text-6xl">Little Moments, Big Memories.</h1>
        <p className="mt-5 max-w-md text-lg">Capture your favourite moments and turn them into adorable photo strips.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <button className="btn-primary" onClick={start}><Camera size={18} /> Start Photo Booth</button>
          <button className="btn-soft" onClick={() => document.getElementById('templates')?.scrollIntoView({ behavior: 'smooth' })}>Explore Templates</button>
        </div>
        <p className="mt-4 flex items-center gap-2 text-sm"><ShieldCheck size={16} /> Photos are processed locally in your browser.</p>
      </div>
      <div className="relative mx-auto flex h-[360px] w-full max-w-md items-center justify-center sm:h-[440px]" aria-hidden>
        <div className="absolute inset-6 rounded-[3rem] bg-lav" />
        {strips.map((s, i) => (
          <img key={i} src={s} alt="" className="absolute w-32 rounded-md shadow-soft sm:w-40" style={{ transform: `translateX(${(i - 1) * 105}px) rotate(${(i - 1) * 7}deg) translateY(${i === 1 ? -10 : 14}px)`, zIndex: i === 1 ? 2 : 1 }} />
        ))}
      </div>
    </section>
  );
}

const STEPS = [[Camera, 'Allow your camera', 'Pick the front or rear camera and get comfy.'], [Timer, 'Smile five times', 'A 5-second countdown before each of the five shots.'],
  [Wand2, 'Style your strip', 'Choose a template, filters, caption and borders. Retake any shot.'], [Download, 'Download', 'Save your strip as a JPG or a printable PDF.']];

export default function Landing({ start }) {
  const thumbs = useMemo(() => TEMPLATES.map((t) => getThumb(t, 0.34)), []);
  return (
    <main>
      <Hero start={start} />
      <section className="mx-auto max-w-6xl px-4 py-10" id="how">
        <h2 className="font-display text-3xl">How it works</h2>
        <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map(([Icon, t, d], i) => (
            <li key={t} className={`card ${i % 2 ? 'bg-lav' : 'bg-pink'}`}>
              <Icon className="mb-3" /><h3 className="text-lg font-semibold">{t}</h3><p className="mt-1 text-sm">{d}</p>
            </li>
          ))}
        </ol>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-10" id="templates">
        <h2 className="font-display text-3xl">Eight strips to choose from</h2>
        <p className="mt-2">Every template has its own frames, borders and decorations.</p>
        <div className="-mx-4 mt-6 flex snap-x gap-5 overflow-x-auto px-4 pb-4">
          {TEMPLATES.map((t, i) => (
            <button key={t.id} onClick={start} className="group w-40 shrink-0 snap-start text-center sm:w-48">
              <img src={thumbs[i]} alt={`${t.name} template`} className="w-full rounded-md shadow-soft transition group-hover:-translate-y-2 group-hover:rotate-1" />
              <span className="mt-3 block font-medium">{t.name}</span>
            </button>
          ))}
        </div>
      </section>
      <section className="mx-auto max-w-4xl px-4 py-10" id="about">
        <div className="card flex flex-col items-center gap-3 bg-lav p-8 text-center">
          <ShieldCheck size={36} />
          <h2 className="font-display text-3xl">Your photos never leave your device</h2>
          <p className="max-w-xl">SnapBooth runs entirely in your browser. There are no accounts, no servers receiving your pictures, no analytics and nothing saved to storage. Photos exist only in temporary memory and are cleared when you start a new session or close the tab.</p>
          <button className="btn-primary mt-2" onClick={start}><Sparkles size={18} /> Start Photo Booth</button>
        </div>
      </section>
    </main>
  );
}
