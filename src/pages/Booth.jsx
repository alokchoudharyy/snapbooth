import { useEffect, useState } from 'react';
import useCamera from '../hooks/useCamera';
import usePhotoCapture, { TOTAL } from '../hooks/usePhotoCapture';
import CameraView from '../components/CameraView';
import Editor from '../components/Editor';
import { clearCache } from '../utils/render';

export default function Booth() {
  const cam = useCamera();
  const cap = usePhotoCapture(cam.videoRef, cam.facing === 'user');
  const [pending, setPending] = useState(null); // slot to retake once camera is ready
  const photos = cap.photos.filter(Boolean);
  const full = photos.length >= TOTAL;

  useEffect(() => { if (cam.status === 'ready' && pending !== null && !cap.running) { cap.begin([pending]); setPending(null); } }, [cam.status, pending]); // eslint-disable-line
  // Finished → release the camera
  useEffect(() => { if (full && !cap.running && pending === null && cam.status === 'ready') cam.stop(); }, [full, cap.running, pending, cam.status]); // eslint-disable-line
  useEffect(() => () => clearCache(), []);

  const restart = () => { cap.reset(); clearCache(); setPending(null); if (cam.status !== 'ready') cam.start(cam.facing); };
  const retake = (i) => { setPending(i); window.scrollTo({ top: 0, behavior: 'smooth' }); if (cam.status !== 'ready') cam.start(cam.facing); };
  const showCam = !(full && cam.status === 'idle' && pending === null);

  return (
    <main className="px-4 py-8">
      <h1 className="mb-6 text-center font-display text-3xl">Photo Booth</h1>
      {showCam && <CameraView cam={cam} cap={cap} onStart={() => cap.begin([0, 1, 2, 3, 4])} onResume={() => cap.begin(Array.from({ length: TOTAL - photos.length }, (_, i) => photos.length + i))} onRestart={restart} />}
      {!showCam && <div className="text-center"><button className="btn-soft" onClick={restart}>Start a new session</button></div>}
      <p className="mx-auto mt-4 max-w-md text-center text-sm">🔒 Photos are processed locally in your browser and are never uploaded.</p>
      {photos.length >= 4 && <Editor photos={photos} setPhotos={cap.setPhotos} onRetake={retake} locked={cap.running || pending !== null} />}
    </main>
  );
}
