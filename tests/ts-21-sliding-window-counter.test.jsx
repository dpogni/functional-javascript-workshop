import { EventLog, BucketCounter } from '@ex/ts-21-sliding-window-counter/windowCounter.ts';
import { typeChecker } from './ts.js';

const { fileCompiles, compiles, code } = typeChecker('ts-21-sliding-window-counter', 'windowCounter.ts');

const T = 1_700_000_000;

/** Largest array / typed array / Map / Set held directly on the instance. */
function largestCollection(instance) {
  const sizes = Object.values(instance).map((v) =>
    Array.isArray(v) || ArrayBuffer.isView(v) ? v.length : v instanceof Map || v instanceof Set ? v.size : -1
  );
  return Math.max(-1, ...sizes);
}

describe('21 · Sliding-window counter', () => {
  test('your file compiles under strict mode', () => fileCompiles());

  test('both classes implement WindowCounter', () =>
    compiles(`
      import { EventLog, BucketCounter, type WindowCounter } from './windowCounter';
      const counters: WindowCounter[] = [new EventLog(), new BucketCounter(60)];
      const n = counters[0].count(${T});
      type _1 = Expect<Equal<typeof n, number>>;
      counters[1].record(${T});
      counters[1].record(${T}, 5);
      const size: number = new EventLog().size;
      // @ts-expect-error windowSeconds is readonly
      counters[0].windowSeconds = 10;
      // @ts-expect-error the window is a number
      new BucketCounter('60');
    `)
  );

  test('no any', async () => {
    expect(await code()).not.toMatch(/\bany\b/);
  });

  for (const [name, Counter] of [
    ['EventLog', EventLog],
    ['BucketCounter', BucketCounter],
  ]) {
    describe(name, () => {
      test('defaults to a 300-second window and rejects bad windows', () => {
        expect(new Counter().windowSeconds).toBe(300);
        expect(() => new Counter(0)).toThrow(RangeError);
        expect(() => new Counter(-5)).toThrow(RangeError);
        expect(() => new Counter(1.5)).toThrow(RangeError);
      });

      test('counts events (and amounts) inside the window', () => {
        const c = new Counter(300);
        c.record(T);
        c.record(T, 3);
        c.record(T + 10);
        expect(c.count(T)).toBe(4);
        expect(c.count(T + 10)).toBe(5);
      });

      test('an event counts until windowSeconds have passed, then expires', () => {
        const c = new Counter(300);
        c.record(T);
        expect(c.count(T + 299)).toBe(1);
        expect(c.count(T + 300)).toBe(0);
      });

      test('events from the future are not counted', () => {
        const c = new Counter(60);
        c.record(T + 5);
        expect(c.count(T)).toBe(0);
        expect(c.count(T + 5)).toBe(1);
      });

      test('late (out-of-order) events inside the window still count', () => {
        const c = new Counter(60);
        c.record(T);
        c.record(T - 5);
        c.record(T - 59);
        expect(c.count(T)).toBe(3);
      });

      test('second 0 is a real timestamp', () => {
        const c = new Counter(10);
        c.record(0);
        expect(c.count(0)).toBe(1);
        expect(c.count(9)).toBe(1);
        expect(c.count(10)).toBe(0);
      });

      test('matches a brute-force count on a long stream', () => {
        const c = new Counter(30);
        const all = [];
        let seed = 42;
        const rand = () => ((seed = (seed * 1103515245 + 12345) % 2 ** 31) / 2 ** 31);
        for (let now = T; now < T + 200; now++) {
          // a few events per second, some arriving up to 10 s late
          for (let k = Math.floor(rand() * 4); k > 0; k--) {
            const t = now - Math.floor(rand() * 10);
            c.record(t);
            all.push(t);
          }
          if (now % 7 === 0) {
            const expected = all.filter((t) => t <= now && t > now - 30).length;
            expect(c.count(now)).toBe(expected);
          }
        }
      });
    });
  }

  test('EventLog drops expired events when counting', () => {
    const log = new EventLog(60);
    for (let i = 0; i < 100; i++) log.record(T + i);
    expect(log.size).toBe(100);
    expect(log.count(T + 99)).toBe(60);
    expect(log.size).toBe(60);
  });

  test('BucketCounter: a late event never wipes out newer data', () => {
    const c = new BucketCounter(60);
    c.record(T, 5);
    c.record(T - 60); // same bucket as T, but a whole window older
    expect(c.count(T)).toBe(5);
  });

  test('BucketCounter: a new second reuses a stale bucket', () => {
    const c = new BucketCounter(60);
    c.record(T, 5);
    c.record(T + 60, 2); // same bucket, one window later
    expect(c.count(T + 60)).toBe(2);
  });

  test('BucketCounter: memory stays fixed under heavy traffic', () => {
    const c = new BucketCounter(60);
    expect(largestCollection(c)).toBeGreaterThan(0);
    for (let i = 0; i < 20_000; i++) c.record(T + Math.floor(i / 3));
    expect(largestCollection(c)).toBeLessThanOrEqual(60);
    expect(c.count(T + 6666)).toBe(60 * 3 - 1);
  });
});
