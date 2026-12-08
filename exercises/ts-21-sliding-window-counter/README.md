# 21 · Sliding-window counter: from event log to ring buffer

**Stage:** 6 · Interview problems · **Level:** Advanced · **Topic:** Sliding windows, ring buffers, out-of-order events · **File:** `windowCounter.ts` · ★ Interview problem

**Builds on:** classes and interfaces (2), `readonly` (2).  
**New here:** a practical data-structure question, asked as a multi-part interview: a naive solution, then an optimised one, then follow-ups about edge cases and scale.

This is the well-known Affirm "timestamp bucketing / analytics" screen. It
mirrors real fintech work: counting API requests, declined payments or fraud
flags over **the last 5 minutes** of a stream of events. Interviewers care
less about clever algorithms and more about clean design, edge cases and
whether you can explain the trade-offs.

```ts
const counter = new BucketCounter(300);   // a 5-minute window, 1-second buckets
counter.record(1_700_000_000);            // an event at this epoch second
counter.record(1_700_000_000, 3);         // 3 more in the same second
counter.count(1_700_000_120);             // 4: all of them are < 300 s old
counter.count(1_700_000_300);             // 0: they have all expired
```

## The window

Timestamps are **epoch seconds** (integers). Both classes take
`windowSeconds` (default **300**). An event at time `t` is counted by
`count(now)` when

```
now - windowSeconds < t <= now
```

so with a 300 s window, an event at `1000` is counted from `1000` up to and
including `1299`, and has expired at `1300`. Events "from the future"
(`t > now`) are not counted. Calls to `count` never go back in time
(`now` never decreases).

## Your task

In `windowCounter.ts`, export:

**`interface WindowCounter`**, which both classes implement:

- `readonly windowSeconds: number`
- `record(timestamp: number, amount?: number): void` (`amount` defaults to 1)
- `count(now: number): number`

**Part 1 · `class EventLog`** (the naive sliding-window log). Store every
event. `count(now)` drops the events that have expired and adds up the rest.
Also expose a **`size`** getter: how many events are currently stored, so
the test can check you really drop expired ones.

**Part 2 · `class BucketCounter`** (timestamp bucketing). Memory must not
grow with traffic: keep **one bucket per second** in fixed-size arrays of
length `windowSeconds` (a ring buffer). Each bucket remembers *which second*
it currently holds and the total for that second. `record` is O(1), `count`
is O(window). Keep the buckets in ordinary fields (TypeScript `private` is
fine, `#private` is not), so the test can measure them.

**Part 3 · edge cases.** For both classes:

- **Out-of-order events.** Logs arrive late. `record(t - 5)` after
  `record(t)` must still be counted. In the ring buffer, a late event must
  **never wipe out newer data**: if its bucket already holds a *newer*
  second, the late event is older than the window and is dropped.
- A **new second** landing on a bucket holding an *older* second resets that
  bucket (the old data has expired).
- **Second 0 is a real second.** Don't use `0` to mean "empty bucket".
- `new BucketCounter(0)`, a negative or a fractional window throws a
  **`RangeError`** (both classes).

No `any`.

## Check it

Press **▶ Run tests**, or `npm run check ts-21`.

## Follow-ups to be ready for

Answer these out loud, as you would in the interview. The explainer has
model answers.

1. What are the time and space complexities of each version? When is the
   naive log still the right choice?
2. The Python version usually shown for this question resets a bucket with
   `if times[idx] != timestamp`. What goes wrong with late events?
3. How would you make it thread-safe? (And what changes in JavaScript?)
4. How would you count over the last **hour** at 1-second precision without
   a 3,600-step `count`?
5. How would you run this across many servers?

<details><summary>Hint</summary>

```ts
const bucket = second % this.windowSeconds;
if (this.times[bucket] < second) {
  // the bucket holds an older second (or nothing yet): start it fresh
} else if (this.times[bucket] === second) {
  // same second: add to it
} // else: the bucket already holds a newer second, so this event has expired
```

Fill `times` with `-Infinity` so that an empty bucket is older than every
real second, including second 0. In `count`, add a bucket only if its
`times[i]` is inside the window, since stale buckets are never cleared.
</details>

<details><summary>Topics to read</summary>

- [Classes in TypeScript](https://www.typescriptlang.org/docs/handbook/2/classes.html) (`implements`, `private`, `readonly`, getters)
- [Interfaces](https://www.typescriptlang.org/docs/handbook/2/objects.html)
- [Circular buffer](https://en.wikipedia.org/wiki/Circular_buffer)
</details>

<details><summary>Full explainer (spoilers)</summary>

**One solution**

```ts
export interface WindowCounter {
  readonly windowSeconds: number;
  record(timestamp: number, amount?: number): void;
  count(now: number): number;
}

function checkWindow(windowSeconds: number): number {
  if (!Number.isInteger(windowSeconds) || windowSeconds <= 0) {
    throw new RangeError(`windowSeconds must be a positive integer, got ${windowSeconds}`);
  }
  return windowSeconds;
}

export class EventLog implements WindowCounter {
  readonly windowSeconds: number;
  private events: { timestamp: number; amount: number }[] = [];

  constructor(windowSeconds = 300) {
    this.windowSeconds = checkWindow(windowSeconds);
  }
  get size(): number {
    return this.events.length;
  }
  record(timestamp: number, amount = 1): void {
    this.events.push({ timestamp, amount });
  }
  count(now: number): number {
    const start = now - this.windowSeconds;
    // Late events make the log unsorted, so filter rather than shift from the front.
    this.events = this.events.filter((e) => e.timestamp > start);
    return this.events.reduce((sum, e) => (e.timestamp <= now ? sum + e.amount : sum), 0);
  }
}

export class BucketCounter implements WindowCounter {
  readonly windowSeconds: number;
  private times: number[];
  private totals: number[];

  constructor(windowSeconds = 300) {
    this.windowSeconds = checkWindow(windowSeconds);
    this.times = new Array<number>(windowSeconds).fill(-Infinity);
    this.totals = new Array<number>(windowSeconds).fill(0);
  }
  record(timestamp: number, amount = 1): void {
    const second = Math.floor(timestamp);
    const i = second % this.windowSeconds;
    if (this.times[i] < second) {
      this.times[i] = second;
      this.totals[i] = amount;
    } else if (this.times[i] === second) {
      this.totals[i] += amount;
    }
    // else: the bucket holds a newer second, so this late event has already expired.
  }
  count(now: number): number {
    let total = 0;
    for (let i = 0; i < this.windowSeconds; i++) {
      const t = this.times[i];
      if (t <= now && t > now - this.windowSeconds) total += this.totals[i];
    }
    return total;
  }
}
```

**1 · Complexities and trade-offs**

| | Event log | Ring buffer |
|---|---|---|
| `record` | O(1) | O(1) |
| `count` | O(N) events in the window (O(log N) with binary search, if the log is sorted) | O(W) buckets, e.g. 300 |
| Memory | O(N): grows with traffic | O(W): fixed, whatever the load |
| Precision | Exact | Per second; events in the same second merge |

The log is still right when traffic is low, when you need exact timestamps
(an audit trail), or when you need more than a count (the events themselves).

**2 · The `!=` bug**

`if times[idx] != timestamp: reset` treats *any* other second as stale. A late
event for second `t - 300` maps to the same bucket as `t`, so it **replaces**
the current second's count with 1. Comparing with `<` keeps the newer data and
drops the late event, which is outside the window anyway. The common Python
version has two more quiet bugs: `times` starts at `0`, which is also a real
timestamp, and `count` checks only `now - times[i] < window`, so a bucket from
the *future* (a skewed clock) counts too.

**3 · Thread safety**

In Java, Go or Python with threads, two `record` calls can read the same
bucket, both see an old second, and both reset it: one event is lost.
Options: a lock around `record`/`count` (simple, contended under load); a
lock per bucket (striping); or atomics: compare-and-swap the bucket's second,
then atomic-add the total. Packing `(second, count)` into one 64-bit word lets
a single CAS update both. `count` can tolerate slightly stale reads; it's a
metric, not a balance.

In JavaScript, one event loop runs your code, so `record` can't be
interrupted halfway, and this class is safe as written. The problem returns
with Worker threads sharing a `SharedArrayBuffer`, where you'd use `Atomics`
(`Atomics.compareExchange`, `Atomics.add`) on `Int32Array`/`BigInt64Array`
buckets.

**4 · Longer windows**

Make the count O(1) by keeping a **running total**: add on `record`, and
subtract a bucket when it's reset or leaves the window. Or use two levels:
seconds for the last minute and minutes for the hour, the way monitoring
systems roll up data. Querying an arbitrary range is a prefix-sum or
Fenwick-tree problem.

**5 · Many servers**

Each server counts locally and ships per-second buckets to an aggregator,
or everything writes to Redis (`INCR` on a key per second, with
`EXPIRE`, or a sorted set for the log version). Partition by key (user,
merchant) so one counter isn't a hotspot. Late or reordered events are why
stream processors (Flink, Kafka Streams) talk about **watermarks** and
**allowed lateness**, which is the same "how late is too late" rule you
implemented here.
</details>
