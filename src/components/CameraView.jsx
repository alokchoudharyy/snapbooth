import { Camera, SwitchCamera, X, RotateCcw, Play, Loader2 } from 'lucide-react';
import { TOTAL } from '../hooks/usePhotoCapture';

export default function CameraView({ cam, cap, onStart, onResume, onRestart }) {
  const n = cap.photos.filter(Boolean).length;
  const off = cam.status !== 'ready';
  const idle = ['idle', 'denied', 'unavailable', 'unsupported', 'error'].includes(cam.status);
  return (
    <div className="card mx-auto max-w-2xl">
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-ink">
        <video ref={cam.videoRef} autoPlay playsInline muted className={`h-full w-full object-cover ${cam.facing === 'user' ? '-scale-x-100' : ''}`} />
        {off && (
          <div className="absolute inset-0 grid place-items-center bg-ink/90 p-6 text-center text-white">
            {cam.status === 'loading' ? <p className="flex items-center gap-2"><Loader2 className="animate-spin" /> Waiting for camera permission…</p>
              : cam.error ? <p role="alert">{cam.error}</p>
              : <div className="max-w-sm space-y-2"><p className="font-display text-2xl">Before we start</p>
                <ul className="list-inside list-disc text-left text-sm"><li>Allow camera access when asked.</li><li>You get 5 photos, each after a 5-second countdown.</li><li>Find good light and hold your phone steady.</li><li>You can retake any photo afterwards.</li></ul></div>}
          </div>
        )}
        {cap.running && cap.count > 0 && <div key={cap.count} className="pointer-events-none absolute inset-0 grid place-items-center"><span className="animate-pop font-display text-[7rem] text-white drop-shadow-[0_4px_12px_rgba(0,0,0,.5)] sm:text-[11rem]">{cap.count}</span></div>}
        {cap.running && <div className="absolute left-3 top-3 rounded-full bg-white/90 px-4 py-1 font-medium text-ink">Photo {cap.slot + 1}/{TOTAL}</div>}
        {cap.flash && <div className="absolute inset-0 animate-flash bg-white" />}
      </div>
      <div className="mt-4 flex gap-2" role="progressbar" aria-valuemin={0} aria-valuemax={TOTAL} aria-valuenow={n}>
        {Array.from({ length: TOTAL }, (_, i) => <div key={i} className={`h-2 flex-1 rounded-full ${cap.photos[i] ? 'bg-ink' : 'bg-lav'}`} />)}
      </div>
      <div className="mt-3 grid grid-cols-5 gap-2">
        {Array.from({ length: TOTAL }, (_, i) => (
          <div key={i} className={`aspect-[4/3] overflow-hidden rounded-xl bg-lav ${cap.running && cap.slot === i ? 'ring-2 ring-ink' : ''}`}>
            {cap.photos[i] ? <img src={cap.photos[i].src} alt={`Captured photo ${i + 1}`} className="h-full w-full object-cover" /> : <span className="grid h-full place-items-center text-sm opacity-60">{i + 1}</span>}
          </div>
        ))}
      </div>
      {cap.note && <p className="mt-3 text-sm text-red-700" role="alert">{cap.note}</p>}
      <div className="mt-4 flex flex-wrap justify-center gap-3">
        {idle && <button className="btn-primary" onClick={() => cam.start(cam.facing)}><Camera size={18} /> Enable camera</button>}
        {!off && !cap.running && n === 0 && <button className="btn-primary" onClick={onStart}><Play size={18} /> Start Capturing</button>}
        {!off && !cap.running && n > 0 && n < TOTAL && <button className="btn-primary" onClick={onResume}><Play size={18} /> Resume</button>}
        {cap.running && <button className="btn-soft" onClick={cap.cancel}><X size={18} /> Cancel</button>}
        {!off && !cap.running && <button className="btn-soft" onClick={cam.flip}><SwitchCamera size={18} /> Switch camera</button>}
        {n > 0 && !cap.running && <button className="btn-soft" onClick={onRestart}><RotateCcw size={18} /> Restart session</button>}
      </div>
    </div>
  );
}
