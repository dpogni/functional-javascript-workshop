export interface WindowStats {
  count: number;
  avg: number;
  min: number;
  max: number;
  p50: number;
  p95: number;
}

/** Nearest-rank percentile. Doesn't modify `values`. */
export function percentile(values: readonly number[], p: number): number {
  if (values.length === 0) throw new RangeError('percentile of an empty list');
  if (!(p >= 0 && p <= 100)) throw new RangeError(`p must be between 0 and 100, got ${p}`);
  const sorted = [...values].sort((a, b) => a - b);
  return sorted[Math.max(0, Math.ceil((p / 100) * sorted.length) - 1)];
}

type Bucket = { second: number; count: number; sum: number; min: number; max: number; values: number[] };

const empty = (second: number): Bucket => ({ second, count: 0, sum: 0, min: Infinity, max: -Infinity, values: [] });

export class LatencyWindow {
  readonly windowSeconds: number;
  private buckets: Bucket[];

  constructor(windowSeconds = 60) {
    if (!Number.isInteger(windowSeconds) || windowSeconds <= 0) {
      throw new RangeError(`windowSeconds must be a positive integer, got ${windowSeconds}`);
    }
    this.windowSeconds = windowSeconds;
    this.buckets = Array.from({ length: windowSeconds }, () => empty(-Infinity));
  }

  record(timestamp: number, latencyMs: number): void {
    const second = Math.floor(timestamp);
    const i = second % this.windowSeconds;
    if (this.buckets[i].second > second) return; // late beyond the window
    if (this.buckets[i].second < second) this.buckets[i] = empty(second);
    const b = this.buckets[i];
    b.count++;
    b.sum += latencyMs;
    b.min = Math.min(b.min, latencyMs);
    b.max = Math.max(b.max, latencyMs);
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
