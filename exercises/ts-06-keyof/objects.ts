// TODO: type these helpers with keyof and generic constraints (see README.md).

export function getProp(obj: Record<string, unknown>, key: string): unknown {
  return obj[key];
}

export function pluck(items: Record<string, unknown>[], key: string): unknown[] {
  return items.map((item) => item[key]);
}

export function pick(obj: Record<string, unknown>, keys: string[]): Record<string, unknown> {
  const result: Record<string, unknown> = {};
  for (const key of keys) result[key] = obj[key];
  return result;
}

export function sortBy(items: Record<string, any>[], key: string) {
  return items.sort((a, b) => (a[key] < b[key] ? -1 : a[key] > b[key] ? 1 : 0));
}
