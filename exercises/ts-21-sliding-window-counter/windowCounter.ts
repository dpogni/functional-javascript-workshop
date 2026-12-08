// TODO: implement both counters (see README.md).

export interface WindowCounter {
  readonly windowSeconds: number;
  record(timestamp: number, amount?: number): void;
  count(now: number): number;
}

// Part 1: store every event.
export class EventLog implements WindowCounter {
  readonly windowSeconds: number;

  constructor(windowSeconds = 300) {
    this.windowSeconds = windowSeconds;
  }

  get size(): number {
    return 0;
  }

  record(timestamp: number, amount = 1): void {}

  count(now: number): number {
    return 0;
  }
}

// Part 2: one bucket per second, in fixed-size arrays (a ring buffer).
export class BucketCounter implements WindowCounter {
  readonly windowSeconds: number;

  constructor(windowSeconds = 300) {
    this.windowSeconds = windowSeconds;
  }

  record(timestamp: number, amount = 1): void {}

  count(now: number): number {
    return 0;
  }
}
