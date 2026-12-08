// TODO: implement percentile and LatencyWindow (see README.md).

export interface WindowStats {
  count: number;
  avg: number;
  min: number;
  max: number;
  p50: number;
  p95: number;
}

export function percentile(values: number[], p: number): number {
  return values.sort()[0];
}

export class LatencyWindow {
  readonly windowSeconds: number;

  constructor(windowSeconds = 60) {
    this.windowSeconds = windowSeconds;
  }

  record(timestamp: number, latencyMs: number): void {}

  stats(now: number): WindowStats {
    return { count: 0, avg: 0, min: 0, max: 0, p50: 0, p95: 0 };
  }
}
