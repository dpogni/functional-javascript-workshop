import { useEffect, useRef, useState } from 'react';

export default function useThrottle(value, interval = 500) {
  const [throttled, setThrottled] = useState(value);
  const lastUpdate = useRef(Date.now());
  const applied = useRef(value);

  useEffect(() => {
    if (Object.is(value, applied.current)) return undefined; // nothing new (e.g. on mount)
    const apply = () => {
      lastUpdate.current = Date.now();
      applied.current = value;
      setThrottled(value);
    };
    const wait = interval - (Date.now() - lastUpdate.current);
    if (wait <= 0) {
      apply(); // leading edge: enough time has passed
      return undefined;
    }
    // trailing edge: a newer value replaces this timeout, so the latest one wins
    const id = setTimeout(apply, wait);
    return () => clearTimeout(id);
  }, [value, interval]);

  return throttled;
}
