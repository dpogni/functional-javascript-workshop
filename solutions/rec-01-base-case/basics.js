export function factorial(n) {
  if (!Number.isInteger(n) || n < 0) throw new RangeError(`factorial needs a whole number ≥ 0, got ${n}`);
  if (n === 0) return 1;
  return n * factorial(n - 1);
}

export function sumTo(n) {
  if (n <= 0) return 0;
  return n + sumTo(n - 1);
}

export function countDown(n) {
  if (n <= 0) return [];
  return [n, ...countDown(n - 1)];
}
