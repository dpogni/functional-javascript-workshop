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

// Part 1: the sliding-window log. Exact, but memory grows with traffic.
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

// Part 2: timestamp bucketing. One bucket per second in a ring buffer: O(window) memory.
export class BucketCounter implements WindowCounter {
  readonly windowSeconds: number;
  private times: number[];
  private totals: number[];

  constructor(windowSeconds = 300) {
    this.windowSeconds = checkWindow(windowSeconds);
    // -Infinity = empty: older than every real second, including second 0.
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
