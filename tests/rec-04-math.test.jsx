import { power, gcd, digitSum, toBinary } from '@ex/rec-04-math/math.js';
import { resetCalls, getCallCount } from '@ex/rec-04-math/callCounter.js';
import { sourceOf, expectNot, expectRecursive } from './source.js';

describe('04 · Fast power, gcd, digits, binary', () => {
  test('power gives the right answers', () => {
    resetCalls(10_000);
    expect(power(2, 0)).toBe(1);
    expect(power(2, 1)).toBe(2);
    expect(power(2, 10)).toBe(1024);
    expect(power(3, 5)).toBe(243);
    expect(power(-2, 3)).toBe(-8);
    expect(power(1.5, 2)).toBe(2.25);
  });

  test('power halves the exponent: O(log n) calls', () => {
    resetCalls(10_000);
    expect(power(2, 1000)).toBe(2 ** 1000);
    expect(getCallCount('power')).toBeGreaterThan(0); // the countCall line is still there
    expect(getCallCount('power')).toBeLessThanOrEqual(12);
    resetCalls(10_000);
    expect(power(1, 1_000_000)).toBe(1);
    expect(getCallCount('power')).toBeLessThanOrEqual(22);
  });

  test('gcd (Euclid)', () => {
    expect(gcd(48, 18)).toBe(6);
    expect(gcd(18, 48)).toBe(6);
    expect(gcd(17, 5)).toBe(1);
    expect(gcd(7, 0)).toBe(7);
    expect(gcd(1071, 462)).toBe(21);
  });

  test('digitSum', () => {
    expect(digitSum(0)).toBe(0);
    expect(digitSum(7)).toBe(7);
    expect(digitSum(1234)).toBe(10);
    expect(digitSum(99999)).toBe(45);
  });

  test('toBinary', () => {
    expect(toBinary(0)).toBe('0');
    expect(toBinary(1)).toBe('1');
    expect(toBinary(5)).toBe('101');
    expect(toBinary(8)).toBe('1000');
    expect(toBinary(255)).toBe('11111111');
  });

  test('recursive, with no loops, **, Math.pow, strings of digits or toString(2)', async () => {
    const src = await sourceOf('rec-04-math', 'math.js');
    expectNot(
      src,
      'loops',
      { pattern: /\*\*|Math\.pow/, message: '** / Math.pow' },
      { pattern: /toString\s*\(\s*2\s*\)/, message: 'toString(2)' },
      { pattern: /String\s*\(\s*n\s*\)\s*\.|`\$\{n\}`\s*\./, message: 'converting n to a string to read its digits' }
    );
    expectRecursive(src, 'power', 'gcd', 'digitSum', 'toBinary');
  });
});
