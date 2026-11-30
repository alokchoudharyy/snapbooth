import { useRef, useState } from 'react';
import useCountdown from './useCountdown';
import { grabFrame, shutter, unlockAudio } from '../utils/capture';

export const TOTAL = 5;
// Photos live only in React state (browser memory). Nothing is persisted or uploaded.
export default function usePhotoCapture(videoRef, mirror) {
  const [photos, setPhotos] = useState([]);
  const [queue, setQueue] = useState([]);
  const [qi, setQi] = useState(0);
  const [running, setRunning] = useState(false);
  const [flash, setFlash] = useState(false);
  const [note, setNote] = useState('');
  const flashTimer = useRef();

  const shoot = () => {
    const src = grabFrame(videoRef.current, mirror);
    if (!src) { setRunning(false); setNote('The camera isn’t sending video yet. Check it and press Start again.'); return; }
    shutter(); setFlash(true); clearTimeout(flashTimer.current); flashTimer.current = setTimeout(() => setFlash(false), 350);
    const slot = queue[qi];
    setPhotos((p) => { const n = [...p]; n[slot] = { id: `${Date.now()}-${slot}`, src, filter: n[slot]?.filter || 'original' }; return n; });
    if (qi + 1 < queue.length) setQi(qi + 1); else setRunning(false);
  };
  const count = useCountdown(running, `${queue.join()}:${qi}`, 5, shoot);

  const begin = (slots) => { unlockAudio(); setNote(''); setQueue(slots); setQi(0); setRunning(true); };
  const cancel = () => setRunning(false);
  const reset = () => { setRunning(false); setPhotos([]); setQueue([]); setQi(0); };
  return { photos, setPhotos, running, count, slot: queue[qi], flash, note, begin, cancel, reset };
}
