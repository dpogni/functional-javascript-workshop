import { countCall } from './callCounter.js';

const fibCache = new Map();
export function fib(n) {
  countCall('fib');
  if (n < 2) return n;
  if (fibCache.has(n)) return fibCache.get(n);
  const result = fib(n - 1) + fib(n - 2);
  fibCache.set(n, result);
  return result;
}

const gridCache = new Map();
export function gridPaths(rows, cols) {
  countCall('gridPaths');
  if (rows === 1 || cols === 1) return 1;
  const key = `${rows},${cols}`; // the state is both numbers
  if (!gridCache.has(key)) gridCache.set(key, gridPaths(rows - 1, cols) + gridPaths(rows, cols - 1));
  return gridCache.get(key);
}

export function memoize(fn) {
  const cache = new Map();
  return (...args) => {
    const key = JSON.stringify(args);
    if (!cache.has(key)) cache.set(key, fn(...args));
    return cache.get(key);
  };
}
