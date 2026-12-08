// TODO: implement a sliding-window rate limiter (see README.md).
// The types below are too loose: tighten Decision into a discriminated union.

export type Decision = {
  allowed: boolean;
  remaining?: number;
  retryAfterMs?: number;
};

export interface RateLimiter {
  tryAcquire(key: string, now: number): Decision;
  reset(key: string): void;
  size(): number;
  sweep(now: number): void;
}

export function createRateLimiter(options: { limit: number; windowMs: number }): RateLimiter {
  return {
    tryAcquire(key, now) {
      return { allowed: true, remaining: options.limit };
    },
    reset(key) {},
    size() {
      return 0;
    },
    sweep(now) {},
  };
}
