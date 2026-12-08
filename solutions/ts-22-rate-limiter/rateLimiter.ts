export type Decision = { allowed: true; remaining: number } | { allowed: false; retryAfterMs: number };

export interface RateLimiter {
  tryAcquire(key: string, now: number): Decision;
  reset(key: string): void;
  size(): number;
  sweep(now: number): void;
}

export function createRateLimiter({ limit, windowMs }: { limit: number; windowMs: number }): RateLimiter {
  if (!Number.isInteger(limit) || limit <= 0) throw new RangeError('limit must be a positive integer');
  if (!(windowMs > 0)) throw new RangeError('windowMs must be positive');

  // Allowed request times per key, oldest first. Never longer than `limit`.
  const log = new Map<string, number[]>();

  const live = (times: number[], now: number): number[] => {
    let expired = 0;
    while (expired < times.length && times[expired] <= now - windowMs) expired++;
    if (expired > 0) times.splice(0, expired);
    return times;
  };

  return {
    tryAcquire(key, now) {
      const times = live(log.get(key) ?? [], now);
      if (times.length >= limit) {
        log.set(key, times);
        return { allowed: false, retryAfterMs: times[0] + windowMs - now };
      }
      times.push(now);
      log.set(key, times);
      return { allowed: true, remaining: limit - times.length };
    },
    reset(key) {
      log.delete(key);
    },
    size() {
      return log.size;
    },
    sweep(now) {
      for (const [key, times] of log) if (live(times, now).length === 0) log.delete(key);
    },
  };
}
