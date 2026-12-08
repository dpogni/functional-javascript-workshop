# 23 · Latency window: averages and percentiles over time

**Stage:** 6 · Interview problems · **Level:** Advanced · **Topic:** Windowed aggregates, percentiles, nullable results · **File:** `latencyWindow.ts` · ★ Interview problem

**Builds on:** the ring buffer (21), `readonly` arrays (3), narrowing `null` (4).  
**New here:** the usual follow-up to exercise 21, *"now track latencies: average, max and p95 over the last minute"*. A count fits in one number per bucket; a percentile doesn't.

```ts
const latencies = new LatencyWindow(60);   // last 60 seconds
latencies.record(1000, 120);               // a 120 ms request at second 1000
latencies.record(1000, 80);
latencies.record(1001, 400);
latencies.stats(1001);
// { count: 3, avg: 200, min: 80, max: 400, p50: 120, p95: 400 }
latencies.stats(2000);                     // null: nothing in the window
```

## Your task

In `latencyWindow.ts`, export:

**`percentile(values, p)`**: the **nearest-rank** percentile: sort the
values ascending and take the one at position `ceil(p / 100 × n)` (counting
from 1), or the first value when `p` is 0. It accepts a `readonly number[]`,
in any order, and must **not** reorder the caller's array. Throw a
`RangeError` for an empty array or `p` outside 0–100.

```ts
percentile([15, 20, 35, 40, 50], 30);   // 20
percentile([15, 20, 35, 40, 50], 100);  // 50
```

**`interface WindowStats`**: `{ count, avg, min, max, p50, p95 }`, all numbers.

**`class LatencyWindow`** with `windowSeconds` (default 60, a `RangeError`
unless a positive integer), and:

- `record(timestamp, latencyMs)`: timestamps in epoch seconds, same window
  rule as exercise 21 (`now - windowSeconds < t <= now`), late events
  included.
- `stats(now)`: a `WindowStats` for the events in the window, or **`null`**
  when there are none (an average of nothing isn't 0).

Use a ring buffer of per-second buckets like exercise 21. Each bucket can
keep a running `count`, `sum`, `min` and `max`, which makes `avg`, `min` and
`max` cheap. The percentiles need the latencies themselves.

No `any`.

## Check it

Press **▶ Run tests**, or `npm run check ts-23`.

## Follow-ups to be ready for

1. Which of these stats can be merged from per-bucket summaries, and which
   can't? Why?
2. At 10,000 requests a second, keeping every latency for p95 is too much.
   What do real systems do?
3. Why is "average latency" a poor alert signal on its own?

<details><summary>Hint</summary>

```ts
type Bucket = { second: number; count: number; sum: number; min: number; max: number; values: number[] };
```

Reset a bucket the same way as exercise 21. In `stats`, combine the buckets
inside the window: add `count` and `sum`, take the min of `min` and the max
of `max`, and gather `values` for the percentiles. Sort a **copy**:
`[...values].sort((a, b) => a - b)`. The default `sort()` compares as strings.
</details>

<details><summary>Topics to read</summary>

- [Percentile, nearest-rank method](https://en.wikipedia.org/wiki/Percentile#The_nearest-rank_method)
- [`readonly` array types](https://www.typescriptlang.org/docs/handbook/2/objects.html#the-readonlyarray-type)
- [`Array.prototype.toSorted`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/toSorted)
</details>

<details><summary>Full explainer (spoilers)</summary>

**One solution**

```ts
export interface WindowStats {
  count: number; avg: number; min: number; max: number; p50: number; p95: number;
}

export function percentile(values: readonly number[], p: number): number {
  if (values.length === 0) throw new RangeError('percentile of an empty list');
  if (!(p >= 0 && p <= 100)) throw new RangeError(`p must be between 0 and 100, got ${p}`);
  const sorted = [...values].sort((a, b) => a - b);
  return sorted[Math.max(0, Math.ceil((p / 100) * sorted.length) - 1)];
}

type Bucket = { second: number; count: number; sum: number; min: number; max: number; values: number[] };
const empty = (second: number): Bucket =>
  ({ second, count: 0, sum: 0, min: Infinity, max: -Infinity, values: [] });

export class LatencyWindow {
  readonly windowSeconds: number;
  private buckets: Bucket[];

  constructor(windowSeconds = 60) {
    if (!Number.isInteger(windowSeconds) || windowSeconds <= 0) throw new RangeError('…');
    this.windowSeconds = windowSeconds;
    this.buckets = Array.from({ length: windowSeconds }, () => empty(-Infinity));
  }

  record(timestamp: number, latencyMs: number): void {
    const second = Math.floor(timestamp);
    const i = second % this.windowSeconds;
    if (this.buckets[i].second > second) return;          // late beyond the window
    if (this.buckets[i].second < second) this.buckets[i] = empty(second);
    const b = this.buckets[i];
    b.count++; b.sum += latencyMs;
    b.min = Math.min(b.min, latencyMs); b.max = Math.max(b.max, latencyMs);
    b.values.push(latencyMs);
  }

  stats(now: number): WindowStats | null {
    const live = this.buckets.filter((b) => b.second <= now && b.second > now - this.windowSeconds);
    const count = live.reduce((n, b) => n + b.count, 0);
    if (count === 0) return null;
    const values = live.flatMap((b) => b.values);
    return {
      count,
      avg: live.reduce((s, b) => s + b.sum, 0) / count,
      min: Math.min(...live.map((b) => b.min)),
      max: Math.max(...live.map((b) => b.max)),
      p50: percentile(values, 50),
      p95: percentile(values, 95),
    };
  }
}
```

**1 · What merges**

`count`, `sum`, `min` and `max` are **decomposable**: the window's value is a
simple combination of the buckets' values, so each bucket stores O(1) and
`stats` is O(window). `avg` is decomposable *as* `sum / count`; averaging
the buckets' averages would be wrong when buckets have different counts.
Percentiles are not decomposable: the p95 of the window is not any function
of the buckets' p95s. That's why this version still stores every value, and
the memory is O(N) again.

**2 · Percentiles at scale**

Store a **histogram** per bucket instead of the values: fixed latency ranges
(0–5 ms, 5–10 ms, … with exponential widths). Histograms merge by adding
counts, so they are decomposable, and the percentile is read from the
cumulative counts with bounded relative error. That's what Prometheus
histograms, HdrHistogram and DDSketch do. t-digest is a similar mergeable
sketch. Mention the trade: exact answers for O(N), or about 1% error for O(1)
per bucket.

**3 · Averages hide pain**

One 10-second request among 999 fast ones barely moves the average, but
that user waited 10 seconds. Tail percentiles (p95, p99) show what the
slowest users see, and with many calls per page load, most users hit the
tail at some point. Alert on p99 and error rate, use the average for
capacity planning.

**TypeScript notes**

Returning `WindowStats | null` makes "no data" impossible to ignore: callers
can't read `.avg` until they've handled `null`. Taking `readonly number[]`
tells callers you won't mutate their array, and the compiler enforces it:
`values.sort()` on a readonly array is a compile error, which steers you to
sorting a copy.
</details>
