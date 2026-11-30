import { useCallback, useEffect, useRef, useState } from 'react';

export default function useCamera() {
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const [status, setStatus] = useState('idle'); // idle | loading | ready | denied | unavailable | unsupported | error
  const [error, setError] = useState('');
  const [facing, setFacing] = useState('user');

  const stop = useCallback(() => {
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    if (videoRef.current) videoRef.current.srcObject = null;
    setStatus((s) => (s === 'ready' || s === 'loading' ? 'idle' : s));
  }, []);

  const start = useCallback(async (mode = 'user') => {
    if (!navigator.mediaDevices?.getUserMedia) { setStatus('unsupported'); setError('This browser does not support camera access. Try the latest Chrome, Safari, Edge or Firefox over HTTPS.'); return; }
    streamRef.current?.getTracks().forEach((t) => t.stop());
    setStatus('loading'); setError(''); setFacing(mode);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: mode, width: { ideal: 1280 }, height: { ideal: 960 } }, audio: false });
      streamRef.current = stream;
      const v = videoRef.current;
      if (v) { v.srcObject = stream; await v.play().catch(() => {}); }
      setStatus('ready');
    } catch (e) {
      if (e.name === 'NotAllowedError' || e.name === 'SecurityError') { setStatus('denied'); setError('Camera access was blocked. Allow the camera in your browser’s site settings, then press “Enable camera” again.'); }
      else if (e.name === 'NotFoundError' || e.name === 'OverconstrainedError') { setStatus('unavailable'); setError('No camera was found on this device.'); }
      else if (e.name === 'NotReadableError') { setStatus('error'); setError('Your camera is being used by another app. Close it and try again.'); }
      else { setStatus('error'); setError(`Could not start the camera (${e.name || 'unknown error'}).`); }
    }
  }, []);

  const flip = useCallback(() => start(facing === 'user' ? 'environment' : 'user'), [facing, start]);
  useEffect(() => () => { streamRef.current?.getTracks().forEach((t) => t.stop()); }, []); // cleanup on leaving the page
  return { videoRef, status, error, facing, start, stop, flip };
}
