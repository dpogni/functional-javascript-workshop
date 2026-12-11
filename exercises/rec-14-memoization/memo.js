import { countCall } from './callCounter.js';

// These work, but they're exponential: fib(70) would take hours.
// TODO: memoize them. Keep the countCall lines: the test counts calls.

export function fib(n) {
  countCall('fib');
  if (n < 2) return n;
  return fib(n - 1) + fib(n - 2);
}

// Ways to walk from the top-left to the bottom-right cell, moving only right or down.
export function gridPaths(rows, cols) {
  countCall('gridPaths');
  if (rows === 1 || cols === 1) return 1;
  return gridPaths(rows - 1, cols) + gridPaths(rows, cols - 1);
}

export function memoize(fn) {
  // TODO: return a function that caches fn's results by JSON.stringify(args)
}
