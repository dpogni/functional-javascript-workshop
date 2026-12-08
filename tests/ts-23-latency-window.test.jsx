import { LatencyWindow, percentile } from '@ex/ts-23-latency-window/latencyWindow.ts';
import { typeChecker } from './ts.js';

const { fileCompiles, compiles, code } = typeChecker('ts-23-latency-window', 'latencyWindow.ts');

const T = 1_700_000_000;

describe('23 · Latency window', () => {
  test('your file compiles under strict mode', () => fileCompiles());

  test('stats can be null, and percentile accepts readonly arrays', () =>
    compiles(`
      import { LatencyWindow, percentile, type WindowStats } from './latencyWindow';
      const w = new LatencyWindow();
      const s = w.stats(${T});
      type _1 = Expect<Equal<typeof s, WindowStats | null>>;
      // @ts-expect-error handle null first
      s.avg;
      if (s) {
        const p95: number = s.p95;
      }
      const frozen: readonly number[] = [3, 1, 2];
      const p: number = percentile(frozen, 50);
    `)
  );

  test('no any', async () => {
    expect(await code()).not.toMatch(/\bany\b/);
  });

  describe('percentile', () => {
    test('nearest-rank', () => {
      const v = [15, 20, 35, 40, 50];
      expect(percentile(v, 5)).toBe(15);
      expect(percentile(v, 30)).toBe(20);
      expect(percentile(v, 40)).toBe(20);
      expect(percentile(v, 50)).toBe(35);
      expect(percentile(v, 100)).toBe(50);
      expect(percentile(v, 0)).toBe(15);
      expect(percentile([7], 95)).toBe(7);
    });

    test('sorts numerically, without touching the input', () => {
      const v = [100, 9, 25, 3];
      expect(percentile(v, 50)).toBe(9);
      expect(percentile(v, 100)).toBe(100);
      expect(v).toEqual([100, 9, 25, 3]);
    });

    test('rejects an empty list and out-of-range p', () => {
      expect(() => percentile([], 50)).toThrow(RangeError);
      expect(() => percentile([1], -1)).toThrow(RangeError);
      expect(() => percentile([1], 101)).toThrow(RangeError);
    });
  });

  describe('LatencyWindow', () => {
    test('defaults to 60 seconds and rejects bad windows', () => {
      expect(new LatencyWindow().windowSeconds).toBe(60);
      expect(() => new LatencyWindow(0)).toThrow(RangeError);
      expect(() => new LatencyWindow(2.5)).toThrow(RangeError);
    });

    test('stats over the window', () => {
      const w = new LatencyWindow(60);
      w.record(T, 120);
      w.record(T, 80);
      w.record(T + 1, 400);
      expect(w.stats(T + 1)).toEqual({ count: 3, avg: 200, min: 80, max: 400, p50: 120, p95: 400 });
    });

    test('null when the window is empty', () => {
      const w = new LatencyWindow(60);
      expect(w.stats(T)).toBeNull();
      w.record(T, 50);
      expect(w.stats(T + 59)).not.toBeNull();
      expect(w.stats(T + 60)).toBeNull();
    });

    test('old seconds expire and future ones are ignored', () => {
      const w = new LatencyWindow(10);
      w.record(T, 1000);
      w.record(T + 5, 10);
      w.record(T + 23, 99); // not counted until T + 23
      expect(w.stats(T + 9)).toMatchObject({ count: 2, max: 1000 });
      expect(w.stats(T + 10)).toMatchObject({ count: 1, avg: 10, min: 10, max: 10 });
    });

    test('late events count, and never wipe out newer data', () => {
      const w = new LatencyWindow(10);
      w.record(T, 30);
      w.record(T - 3, 10);
      w.record(T - 10, 999); // same bucket as T, a whole window older
      expect(w.stats(T)).toMatchObject({ count: 2, avg: 20, min: 10, max: 30 });
    });

    test('matches a brute-force computation on a long stream', () => {
      const w = new LatencyWindow(20);
      const all = [];
      let seed = 7;
      const rand = () => ((seed = (seed * 1103515245 + 12345) % 2 ** 31) / 2 ** 31);
      for (let now = T; now < T + 120; now++) {
        for (let k = Math.floor(rand() * 5); k > 0; k--) {
          const t = now - Math.floor(rand() * 5);
          const ms = Math.floor(rand() * 500);
          w.record(t, ms);
          all.push([t, ms]);
        }
        if (now % 9 === 0) {
          const v = all.filter(([t]) => t <= now && t > now - 20).map(([, ms]) => ms);
          const sorted = [...v].sort((a, b) => a - b);
          const rank = (p) => sorted[Math.max(0, Math.ceil((p / 100) * v.length) - 1)];
          const s = w.stats(now);
          expect(s.count).toBe(v.length);
          expect(s.avg).toBeCloseTo(v.reduce((a, b) => a + b, 0) / v.length, 9);
          expect([s.min, s.max, s.p50, s.p95]).toEqual([sorted[0], sorted.at(-1), rank(50), rank(95)]);
        }
      }
    });
  });
});
