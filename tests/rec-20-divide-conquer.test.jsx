import { binarySearch, mergeSort } from '@ex/rec-20-divide-conquer/sorting.js';
import { resetCalls, getCallCount } from '@ex/rec-20-divide-conquer/callCounter.js';
import { sourceOf, expectNot, expectRecursive } from './source.js';

let seed = 7;
const rand = () => ((seed = (seed * 1103515245 + 12345) % 2 ** 31) / 2 ** 31);

describe('20 · Binary search and merge sort', () => {
  test('binarySearch finds the index, or -1', () => {
    resetCalls(1000);
    const sorted = [1, 3, 5, 7, 9, 11];
    sorted.forEach((v, i) => expect(binarySearch(sorted, v)).toBe(i));
    expect(binarySearch(sorted, 0)).toBe(-1);
    expect(binarySearch(sorted, 6)).toBe(-1);
    expect(binarySearch(sorted, 12)).toBe(-1);
    expect(binarySearch([], 1)).toBe(-1);
    expect(binarySearch([4], 4)).toBe(0);
  });

  test('binarySearch on 100,000 items: at most 20 calls', () => {
    const sorted = Array.from({ length: 100_000 }, (_, i) => i * 2);
    for (const target of [0, 2, 99_998, 123_456, 199_998, 77_777, -5, 200_001]) {
      resetCalls(1000);
      expect(binarySearch(sorted, target)).toBe(target % 2 === 0 && target >= 0 && target < 200_000 ? target / 2 : -1);
      expect(getCallCount('binarySearch')).toBeGreaterThan(0);
      expect(getCallCount('binarySearch')).toBeLessThanOrEqual(20);
    }
  });

  test('mergeSort sorts numbers into a new array', () => {
    const input = [5, 2, 9, 1, 5, 6, -3, 0];
    const out = mergeSort(input);
    expect(out).toEqual([-3, 0, 1, 2, 5, 5, 6, 9]);
    expect(input).toEqual([5, 2, 9, 1, 5, 6, -3, 0]);
    expect(mergeSort([])).toEqual([]);
    const one = [1];
    expect(mergeSort(one)).toEqual([1]);
    expect(mergeSort(one)).not.toBe(one);
  });

  test('mergeSort uses the compare function', () => {
    expect(mergeSort([1, 3, 2], (a, b) => b - a)).toEqual([3, 2, 1]);
    expect(mergeSort(['pear', 'fig', 'apple'], (a, b) => a.localeCompare(b))).toEqual(['apple', 'fig', 'pear']);
  });

  test('mergeSort is stable', () => {
    const people = [
      { name: 'Ada', team: 'b' },
      { name: 'Ben', team: 'a' },
      { name: 'Cy', team: 'b' },
      { name: 'Di', team: 'a' },
      { name: 'Ed', team: 'b' },
      { name: 'Flo', team: 'a' },
    ];
    const byTeam = mergeSort(people, (x, y) => x.team.localeCompare(y.team));
    expect(byTeam.map((p) => p.name)).toEqual(['Ben', 'Di', 'Flo', 'Ada', 'Cy', 'Ed']);
  });

  test('mergeSort sorts 50,000 numbers quickly', () => {
    const big = Array.from({ length: 50_000 }, () => Math.floor(rand() * 1e6));
    const start = performance.now();
    const out = mergeSort(big);
    expect(performance.now() - start).toBeLessThan(1000);
    const expected = [...big].sort((a, b) => a - b);
    expect(out).toEqual(expected);
  });

  test('recursive, without sort / toSorted', async () => {
    const src = await sourceOf('rec-20-divide-conquer', 'sorting.js');
    expectNot(src, { pattern: /\.sort\s*\(|\.toSorted\s*\(/, message: 'sort / toSorted' });
    expectRecursive(src, 'binarySearch', 'mergeSort');
  });
});
