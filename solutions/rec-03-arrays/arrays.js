export function sum(numbers, i = 0) {
  if (i >= numbers.length) return 0;
  return numbers[i] + sum(numbers, i + 1);
}

export function max(numbers, i = 0) {
  if (i >= numbers.length) return undefined;
  if (i === numbers.length - 1) return numbers[i];
  return Math.max(numbers[i], max(numbers, i + 1));
}

export function contains(items, value, i = 0) {
  if (i >= items.length) return false;
  return items[i] === value || contains(items, value, i + 1);
}

export function countWhere(items, predicate, i = 0) {
  if (i >= items.length) return 0;
  return (predicate(items[i]) ? 1 : 0) + countWhere(items, predicate, i + 1);
}
