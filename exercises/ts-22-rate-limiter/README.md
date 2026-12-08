# 22 · Rate limiter: a sliding window per key

**Stage:** 6 · Interview problems · **Level:** Advanced · **Topic:** Sliding-window log, per-key state, discriminated results · **File:** `rateLimiter.ts` · ★ Interview problem

**Builds on:** the sliding-window counter (21), discriminated unions (4), `Result` types (18).  
**New here:** the same window idea, now deciding something: **allow or reject** each request, separately for every user or API key, without leaking memory.

A sibling of exercise 21, asked at Affirm, Stripe, Plaid and most API
companies: "Limit each API key to N requests per rolling window."

```ts
const limiter = createRateLimiter({ limit: 3, windowMs: 1000 });
limiter.tryAcquire('key-a', 0);     // { allowed: true, remaining: 2 }
limiter.tryAcquire('key-a', 100);   // { allowed: true, remaining: 1 }
limiter.tryAcquire('key-a', 200);   // { allowed: true, remaining: 0 }
limiter.tryAcquire('key-a', 300);   // { allowed: false, retryAfterMs: 700 }
limiter.tryAcquire('key-b', 300);   // { allowed: true, remaining: 2 }: keys are independent
limiter.tryAcquire('key-a', 1000);  // { allowed: true, remaining: 0 }: the request at 0 expired
```

## Your task

In `rateLimiter.ts`, export:

- **`type Decision`**: `{ allowed: true; remaining: number } | { allowed: false; retryAfterMs: number }`.
- **`interface RateLimiter`** with the four methods below.
- **`createRateLimiter({ limit, windowMs })`**, returning a `RateLimiter`.
  Throw a `RangeError` unless `limit` is a positive integer and `windowMs` is
  positive.

Methods (times are milliseconds; `now` never goes backwards):

- **`tryAcquire(key, now)`**: a request at `now` is allowed when the key has
  had fewer than `limit` **allowed** requests at times `t` with
  `now - windowMs < t <= now`. If allowed, record it and return how many
  more are allowed right now (`remaining`). If not, record nothing and
  return **`retryAfterMs`**: how long until the oldest request in the window
  expires, so a retry at `now + retryAfterMs` succeeds.
- **`reset(key)`**: forget a key (e.g. after a plan upgrade).
- **`size()`**: how many keys are tracked.
- **`sweep(now)`**: drop keys that have no requests left in the window.
  Without this, a limiter keyed by user ID grows forever.

The `Decision` type must force callers to check `allowed` before reading
`remaining` or `retryAfterMs`. No `any`, no `as` casts.

## Check it

Press **▶ Run tests**, or `npm run check ts-22`.

## Follow-ups to be ready for

1. How much memory does each key use at most? Why?
2. Compare this sliding **log** with a **fixed window**, a **sliding window
   counter** and a **token bucket**. Which would you ship?
3. Ten API servers share the limit. Where does the state live?

<details><summary>Hint</summary>

Keep a `Map<string, number[]>` of allowed request times per key. On each
call, first drop the times that have left the window. The array is sorted
(time only moves forward), so the oldest is at index 0, and it never holds
more than `limit` entries.
</details>

<details><summary>Topics to read</summary>

- [Discriminated unions](https://www.typescriptlang.org/docs/handbook/2/narrowing.html#discriminated-unions)
- [Map](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map)
- [Rate limiting algorithms](https://en.wikipedia.org/wiki/Rate_limiting)
</details>

<details><summary>Full explainer (spoilers)</summary>

**One solution**

```ts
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

  const log = new Map<string, number[]>();
  const live = (times: number[], now: number) => {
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
    reset: (key) => void log.delete(key),
    size: () => log.size,
    sweep(now) {
      for (const [key, times] of log) if (live(times, now).length === 0) log.delete(key);
    },
  };
}
```

**1 · Memory**

Rejected requests are never stored, so a key holds at most `limit`
timestamps however hard it's hammered: O(keys × limit). That's the answer to
"won't the log blow up?" for this version. It's the *number of keys* that
grows, which is what `sweep` (run on a timer) bounds.

**2 · The algorithms**

| Algorithm | Memory per key | Accuracy | Notes |
|---|---|---|---|
| Fixed window (count per minute) | O(1) | Allows 2× bursts at the boundary | Simplest; `INCR` + `EXPIRE` in Redis |
| Sliding log (this one) | O(limit) | Exact | Fine for small limits |
| Sliding window counter | O(1) | Approximate | `current + previous × overlap%`; used by Cloudflare |
| Token bucket | O(1) | Exact for rate + burst | Refill `rate` tokens/s up to `burst`; used by Stripe and AWS |

For a public API, a token bucket is the usual answer: O(1) state, and it
expresses "100/s sustained, bursts of 200" directly.

**3 · Many servers**

Per-server limits are wrong by up to the server count. Shared state usually
lives in Redis: a sorted set per key (`ZREMRANGEBYSCORE`, `ZCARD`, `ZADD`)
inside a Lua script or `MULTI` so the check-and-record is **atomic**.
Otherwise two servers both see `limit - 1` and both allow, which is the same race as
the threads question in exercise 21. If Redis is too slow, give each server a
local budget and sync periodically, accepting some overshoot.

**TypeScript notes**

Annotating the return type as `RateLimiter` lets the object literal's methods
infer their parameter types (`key`, `now`) from the interface, which is
*contextual typing*. And because `Decision` is a discriminated union,
`d.remaining` doesn't compile until you've checked `d.allowed`.
</details>
