import { factorial, sumTo, countDown } from '@ex/rec-01-base-case/basics.js';
import { sourceOf, expectNot, expectRecursive } from './source.js';

const source = () => sourceOf('rec-01-base-case', 'basics.js');

describe('01 · Base case and recursive case', () => {
  test('factorial: 0! is 1, and n! = n × (n−1)!', () => {
    expect(factorial(0)).toBe(1);
    expect(factorial(1)).toBe(1);
    expect(factorial(5)).toBe(120);
    expect(factorial(10)).toBe(3628800);
  });

  test('factorial throws a RangeError for negative or fractional input', () => {
    expect(() => factorial(-1)).toThrow(RangeError);
    expect(() => factorial(2.5)).toThrow(RangeError);
  });

  test('sumTo adds 1 + 2 + … + n', () => {
    expect(sumTo(0)).toBe(0);
    expect(sumTo(1)).toBe(1);
    expect(sumTo(4)).toBe(10);
    expect(sumTo(100)).toBe(5050);
  });

  test('countDown lists n down to 1', () => {
    expect(countDown(0)).toEqual([]);
    expect(countDown(1)).toEqual([1]);
    expect(countDown(5)).toEqual([5, 4, 3, 2, 1]);
  });

  test('each function calls itself, with no loops', async () => {
    const src = await source();
    expectNot(src, 'loops', 'arrayLoops', { pattern: /Array\.from|\.fill\s*\(/, message: 'Array.from / fill' });
    expectNot(src, { pattern: /\(\s*n\s*\+\s*1\s*\)\s*\/\s*2|n\s*\*\s*\(\s*n\s*\+\s*1\s*\)/, message: 'the n(n+1)/2 formula' });
    expectRecursive(src, 'factorial', 'sumTo', 'countDown');
  });
});
