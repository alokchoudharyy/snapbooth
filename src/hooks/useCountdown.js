import { useEffect, useRef, useState } from 'react';

// Counts N → 1 then calls onDone exactly once. Changing `runKey` restarts from `seconds`.
export default function useCountdown(active, runKey, seconds, onDone) {
  const [count, setCount] = useState(seconds);
  const done = useRef(onDone); done.current = onDone;
  useEffect(() => { setCount(seconds); }, [runKey, active, seconds]);
  useEffect(() => {
    if (!active || count <= 0) return undefined;
    const t = setTimeout(() => { if (count === 1) { setCount(0); done.current(); } else setCount(count - 1); }, 1000);
    return () => clearTimeout(t);
  }, [active, count]);
  return count;
}
