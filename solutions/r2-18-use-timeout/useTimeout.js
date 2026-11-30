import { useCallback, useEffect, useLayoutEffect, useRef } from 'react';

export default function useTimeout(callback, delay) {
  // Latest callback and delay, without restarting anything.
  const savedCallback = useRef(callback);
  const delayRef = useRef(delay);
  useLayoutEffect(() => {
    savedCallback.current = callback;
    delayRef.current = delay;
  });

  const timer = useRef(null);

  const clear = useCallback(() => {
    clearTimeout(timer.current);
    timer.current = null;
  }, []);

  const reset = useCallback(() => {
    clear();
    if (delayRef.current === null) return;
    timer.current = setTimeout(() => {
      timer.current = null;
      savedCallback.current();
    }, delayRef.current);
  }, [clear]);

  // Start (or restart) whenever the delay changes; stop on unmount.
  useEffect(() => {
    delayRef.current = delay;
    reset();
    return clear;
  }, [delay, reset, clear]);

  return { reset, clear };
}
