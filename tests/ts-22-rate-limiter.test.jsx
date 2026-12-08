import { createRateLimiter } from '@ex/ts-22-rate-limiter/rateLimiter.ts';
import { typeChecker } from './ts.js';

const { fileCompiles, compiles, code } = typeChecker('ts-22-rate-limiter', 'rateLimiter.ts');

describe('22 · Rate limiter', () => {
  test('your file compiles under strict mode', () => fileCompiles());

  test('Decision is a discriminated union', () =>
    compiles(`
      import type { Decision } from './rateLimiter';
      type _1 = Expect<Equal<Decision, { allowed: true; remaining: number } | { allowed: false; retryAfterMs: number }>>;
    `)
  );

  test('callers must check allowed first', () =>
    compiles(`
      import { createRateLimiter, type RateLimiter } from './rateLimiter';
      const limiter: RateLimiter = createRateLimiter({ limit: 3, windowMs: 1000 });
      const d = limiter.tryAcquire('key', 0);
      // @ts-expect-error check allowed first
      d.remaining.toFixed();
      if (d.allowed) {
        const r: number = d.remaining;
      } else {
        const wait: number = d.retryAfterMs;
      }
      // @ts-expect-error options are required
      createRateLimiter({ limit: 3 });
    `)
  );

  test('no any, and no `as` casts', async () => {
    const source = await code();
    expect(source).not.toMatch(/\bany\b/);
    expect(source).not.toMatch(/\bas\s+(?!const\b)\w/);
  });

  test('rejects bad options', () => {
    expect(() => createRateLimiter({ limit: 0, windowMs: 1000 })).toThrow(RangeError);
    expect(() => createRateLimiter({ limit: 2.5, windowMs: 1000 })).toThrow(RangeError);
    expect(() => createRateLimiter({ limit: 3, windowMs: 0 })).toThrow(RangeError);
  });

  test('allows up to the limit, then rejects with retryAfterMs', () => {
    const limiter = createRateLimiter({ limit: 3, windowMs: 1000 });
    expect(limiter.tryAcquire('a', 0)).toEqual({ allowed: true, remaining: 2 });
    expect(limiter.tryAcquire('a', 100)).toEqual({ allowed: true, remaining: 1 });
    expect(limiter.tryAcquire('a', 200)).toEqual({ allowed: true, remaining: 0 });
    expect(limiter.tryAcquire('a', 300)).toEqual({ allowed: false, retryAfterMs: 700 });
  });

  test('the window slides: a request expires exactly windowMs later', () => {
    const limiter = createRateLimiter({ limit: 3, windowMs: 1000 });
    for (const t of [0, 100, 200]) limiter.tryAcquire('a', t);
    expect(limiter.tryAcquire('a', 999).allowed).toBe(false);
    expect(limiter.tryAcquire('a', 1000)).toEqual({ allowed: true, remaining: 0 });
    expect(limiter.tryAcquire('a', 1050)).toEqual({ allowed: false, retryAfterMs: 50 });
    expect(limiter.tryAcquire('a', 1100)).toEqual({ allowed: true, remaining: 0 });
  });

  test('rejected requests do not use up the limit', () => {
    const limiter = createRateLimiter({ limit: 2, windowMs: 1000 });
    limiter.tryAcquire('a', 0);
    limiter.tryAcquire('a', 0);
    for (let t = 1; t < 1000; t += 10) expect(limiter.tryAcquire('a', t).allowed).toBe(false);
    expect(limiter.tryAcquire('a', 1000)).toEqual({ allowed: true, remaining: 1 });
  });

  test('retrying at now + retryAfterMs succeeds', () => {
    const limiter = createRateLimiter({ limit: 2, windowMs: 500 });
    limiter.tryAcquire('a', 10);
    limiter.tryAcquire('a', 260);
    const d = limiter.tryAcquire('a', 300);
    expect(d.allowed).toBe(false);
    expect(limiter.tryAcquire('a', 300 + d.retryAfterMs - 1).allowed).toBe(false);
    expect(limiter.tryAcquire('a', 300 + d.retryAfterMs).allowed).toBe(true);
  });

  test('keys are independent, and reset forgets one', () => {
    const limiter = createRateLimiter({ limit: 1, windowMs: 1000 });
    expect(limiter.tryAcquire('a', 0).allowed).toBe(true);
    expect(limiter.tryAcquire('b', 0).allowed).toBe(true);
    expect(limiter.tryAcquire('a', 1).allowed).toBe(false);
    expect(limiter.size()).toBe(2);
    limiter.reset('a');
    expect(limiter.size()).toBe(1);
    expect(limiter.tryAcquire('a', 2).allowed).toBe(true);
    expect(limiter.tryAcquire('b', 2).allowed).toBe(false);
  });

  test('sweep drops idle keys only', () => {
    const limiter = createRateLimiter({ limit: 5, windowMs: 1000 });
    for (let i = 0; i < 100; i++) limiter.tryAcquire(`user-${i}`, i);
    limiter.tryAcquire('active', 1500);
    expect(limiter.size()).toBe(101);
    limiter.sweep(1500);
    expect(limiter.size()).toBe(1);
    expect(limiter.tryAcquire('active', 1600)).toEqual({ allowed: true, remaining: 3 });
  });
});
