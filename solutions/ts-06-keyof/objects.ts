export function getProp<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

export function pluck<T, K extends keyof T>(items: readonly T[], key: K): T[K][] {
  return items.map((item) => item[key]);
}

export function pick<T, K extends keyof T>(obj: T, keys: readonly K[]): Pick<T, K> {
  // The loop fills in every key, so the assertion is honest.
  const result = {} as Pick<T, K>;
  for (const key of keys) result[key] = obj[key];
  return result;
}

export function sortBy<T, K extends keyof T>(items: readonly T[], key: K): T[] {
  // Copy first: Array.prototype.sort sorts in place.
  return [...items].sort((a, b) => (a[key] < b[key] ? -1 : a[key] > b[key] ? 1 : 0));
}
