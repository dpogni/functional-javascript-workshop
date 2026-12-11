import { countCall } from './callCounter.js';

export function power(base, exp) {
  countCall('power');
  if (exp === 0) return 1;
  const half = power(base, Math.floor(exp / 2)); // one call, used twice
  return exp % 2 === 0 ? half * half : half * half * base;
}

export function gcd(a, b) {
  if (b === 0) return a;
  return gcd(b, a % b);
}

export function digitSum(n) {
  if (n < 10) return n;
  return (n % 10) + digitSum(Math.floor(n / 10));
}

export function toBinary(n) {
  if (n < 2) return String(n);
  return toBinary(Math.floor(n / 2)) + (n % 2);
}
