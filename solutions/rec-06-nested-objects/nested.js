const isContainer = (value) => value !== null && typeof value === 'object';

export function deepCount(value) {
  if (!isContainer(value)) return 1;
  let count = 0;
  for (const child of Object.values(value)) count += deepCount(child);
  return count;
}

export function deepMap(value, fn) {
  if (!isContainer(value)) return fn(value);
  const result = Array.isArray(value) ? [] : {};
  for (const [key, child] of Object.entries(value)) result[key] = deepMap(child, fn);
  return result;
}

export function deepFreeze(value) {
  if (!isContainer(value)) return value;
  for (const child of Object.values(value)) deepFreeze(child);
  return Object.freeze(value);
}
