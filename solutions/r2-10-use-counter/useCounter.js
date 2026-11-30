import { useCallback, useState } from 'react';

export default function useCounter({ initial = 0, min = -Infinity, max = Infinity, step = 1 } = {}) {
  const [count, setCount] = useState(initial);
  const clamp = useCallback((n) => Math.min(max, Math.max(min, n)), [min, max]);

  const increment = useCallback(() => setCount((c) => clamp(c + step)), [clamp, step]);
  const decrement = useCallback(() => setCount((c) => clamp(c - step)), [clamp, step]);
  const set = useCallback((n) => setCount(clamp(n)), [clamp]);
  const reset = useCallback(() => setCount(initial), [initial]);

  return { count, increment, decrement, reset, set };
}
