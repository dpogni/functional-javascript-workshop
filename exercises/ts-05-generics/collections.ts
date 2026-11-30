// TODO: replace every `any` with type parameters (see README.md).

export function first(items: any[]): any {
  return items[0];
}

export function last(items: any[]): any {
  return items[items.length - 1];
}

export function pair(a: any, b: any): any {
  return [a, b];
}

export function groupBy(items: any[], keyOf: (item: any) => any): any {
  const groups: any = {};
  for (const item of items) {
    const key = keyOf(item);
    (groups[key] ??= []).push(item);
  }
  return groups;
}

export function uniqueBy(items: any[], keyOf: (item: any) => unknown): any[] {
  const seen = new Set<unknown>();
  return items.filter((item) => {
    const key = keyOf(item);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}
