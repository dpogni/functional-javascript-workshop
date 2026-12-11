import { sum, max, contains, countWhere } from '@ex/rec-03-arrays/arrays.js';
import { sourceOf, expectNot, expectRecursive } from './source.js';

const big = Array.from({ length: 3000 }, (_, i) => (i * 7919) % 3001);

describe('03 · Recursion on arrays', () => {
  test('sum', () => {
    expect(sum([])).toBe(0);
    expect(sum([5])).toBe(5);
    expect(sum([1, 2, 3, 4])).toBe(10);
    expect(sum([-2, 2, -5])).toBe(-5);
    expect(sum(big)).toBe(big.reduce((a, b) => a + b, 0));
  });

  test('max', () => {
    expect(max([])).toBeUndefined();
    expect(max([7])).toBe(7);
    expect(max([3, 9, 4])).toBe(9);
    expect(max([-3, -9, -4])).toBe(-3);
    expect(max(big)).toBe(Math.max(...big));
  });

  test('contains', () => {
    expect(contains([], 1)).toBe(false);
    expect(contains([1, 2, 3], 3)).toBe(true);
    expect(contains([1, 2, 3], 4)).toBe(false);
    expect(contains(['1', 2], 1)).toBe(false);
    expect(contains(big, big[2500])).toBe(true);
  });

  test('contains stops at the first match', () => {
    const items = new Proxy([1, 2, 3, 4, 5], {
      get(target, key, receiver) {
        if (key === '3' || key === '4') throw new Error('contains kept going after finding the value');
        return Reflect.get(target, key, receiver);
      },
    });
    expect(contains(items, 2)).toBe(true);
  });

  test('countWhere', () => {
    const isEven = (n) => n % 2 === 0;
    expect(countWhere([], isEven)).toBe(0);
    expect(countWhere([1, 2, 3, 4, 6], isEven)).toBe(3);
    expect(countWhere(['a', '', 'b'], (s) => s)).toBe(2);
    expect(countWhere(big, isEven)).toBe(big.filter(isEven).length);
  });

  test('recursive, with no loops or looping array methods', async () => {
    const src = await sourceOf('rec-03-arrays', 'arrays.js');
    expectNot(src, 'loops', 'arrayLoops', { pattern: /Math\.max\s*\(\s*\.\.\./, message: 'Math.max(...items)' });
    expectRecursive(src, 'sum', 'max', 'contains', 'countWhere');
  });
});
