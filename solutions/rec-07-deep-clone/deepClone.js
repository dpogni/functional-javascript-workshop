export function deepClone(value, seen = new WeakMap()) {
  if (typeof value !== 'object' || value === null) return value; // leaves (and functions) as they are
  if (seen.has(value)) return seen.get(value); // a cycle or a shared reference

  if (value instanceof Date) {
    const copy = new Date(value.getTime());
    seen.set(value, copy);
    return copy;
  }
  if (value instanceof Map) {
    const copy = new Map();
    seen.set(value, copy);
    for (const [k, v] of value) copy.set(deepClone(k, seen), deepClone(v, seen));
    return copy;
  }
  if (value instanceof Set) {
    const copy = new Set();
    seen.set(value, copy);
    for (const v of value) copy.add(deepClone(v, seen));
    return copy;
  }

  const copy = Array.isArray(value) ? [] : Object.create(Object.getPrototypeOf(value));
  seen.set(value, copy); // register before recursing, so cycles find it
  for (const key of Object.keys(value)) copy[key] = deepClone(value[key], seen);
  return copy;
}
