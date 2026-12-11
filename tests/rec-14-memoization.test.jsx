import { fib, gridPaths, memoize } from '@ex/rec-14-memoization/memo.js';
import { resetCalls, getCallCount } from '@ex/rec-14-memoization/callCounter.js';

describe('14 · Memoization', () => {
  test('fib gives the right answers', () => {
    resetCalls(100_000);
    expect([0, 1, 2, 3, 4, 5, 6, 10, 20].map(fib)).toEqual([0, 1, 1, 2, 3, 5, 8, 55, 6765]);
  });

  test('fib(70) in at most ~2n calls', () => {
    resetCalls(500);
    expect(fib(70)).toBe(190392490709135);
    resetCalls(500);
    fib(72);
    expect(getCallCount('fib')).toBeGreaterThan(0); // the countCall line is still there
    expect(getCallCount('fib')).toBeLessThanOrEqual(2 * 72 + 1);
  });

  test('gridPaths gives the right answers', () => {
    resetCalls(100_000);
    expect(gridPaths(1, 1)).toBe(1);
    expect(gridPaths(1, 5)).toBe(1);
    expect(gridPaths(2, 2)).toBe(2);
    expect(gridPaths(3, 3)).toBe(6);
    expect(gridPaths(3, 7)).toBe(28);
  });

  test('gridPaths(18, 18) in a few hundred calls', () => {
    resetCalls(5000);
    expect(gridPaths(18, 18)).toBe(2333606220);
    expect(getCallCount('gridPaths')).toBeGreaterThan(0);
    expect(getCallCount('gridPaths')).toBeLessThanOrEqual(700);
  });

  test('memoize returns the same results and calls fn once per argument list', () => {
    const calls = [];
    const slowAdd = (a, b) => {
      calls.push([a, b]);
      return a + b;
    };
    const add = memoize(slowAdd);
    expect(add(1, 2)).toBe(3);
    expect(add(1, 2)).toBe(3);
    expect(add(2, 1)).toBe(3);
    expect(add(1, 2)).toBe(3);
    expect(calls).toEqual([
      [1, 2],
      [2, 1],
    ]);
  });

  test('memoize caches falsy results too', () => {
    let count = 0;
    const isZero = memoize((n) => {
      count++;
      return n === 0 ? 0 : undefined;
    });
    isZero(0);
    isZero(0);
    isZero(5);
    isZero(5);
    expect(count).toBe(2);
  });

  test('each memoize call has its own cache', () => {
    const double = memoize((n) => n * 2);
    const triple = memoize((n) => n * 3);
    expect(double(5)).toBe(10);
    expect(triple(5)).toBe(15);
  });
});
