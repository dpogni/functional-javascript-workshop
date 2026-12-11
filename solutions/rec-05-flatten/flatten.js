export function deepSum(nested) {
  let total = 0;
  for (const item of nested) total += Array.isArray(item) ? deepSum(item) : item;
  return total;
}

export function flatten(items, depth = Infinity) {
  const result = [];
  for (const item of items) {
    if (Array.isArray(item) && depth > 0) result.push(...flatten(item, depth - 1));
    else result.push(item);
  }
  return result;
}
