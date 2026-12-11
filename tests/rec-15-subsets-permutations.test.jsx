import { subsets, permutations, combinations } from '@ex/rec-15-subsets-permutations/combinatorics.js';

// Compare lists of results in any order.
const normalize = (lists) => lists.map((l) => JSON.stringify(l)).sort();

describe('15 · Subsets, permutations, combinations', () => {
  test('subsets of an empty list and of one item', () => {
    expect(normalize(subsets([]))).toEqual(normalize([[]]));
    expect(normalize(subsets(['a']))).toEqual(normalize([[], ['a']]));
  });

  test('subsets([1, 2, 3]): all 8, items in original order', () => {
    expect(normalize(subsets([1, 2, 3]))).toEqual(normalize([[], [1], [2], [3], [1, 2], [1, 3], [2, 3], [1, 2, 3]]));
  });

  test('subsets of 10 items: 1024 distinct subsets', () => {
    const items = [...'abcdefghij'];
    const result = subsets(items);
    expect(result).toHaveLength(1024);
    expect(new Set(normalize(result)).size).toBe(1024);
  });

  test('permutations', () => {
    expect(normalize(permutations([]))).toEqual(normalize([[]]));
    expect(normalize(permutations([1]))).toEqual(normalize([[1]]));
    expect(normalize(permutations([1, 2, 3]))).toEqual(
      normalize([[1, 2, 3], [1, 3, 2], [2, 1, 3], [2, 3, 1], [3, 1, 2], [3, 2, 1]])
    );
    const six = permutations([1, 2, 3, 4, 5, 6]);
    expect(six).toHaveLength(720);
    expect(new Set(normalize(six)).size).toBe(720);
  });

  test('combinations', () => {
    expect(normalize(combinations([1, 2, 3, 4], 2))).toEqual(normalize([[1, 2], [1, 3], [1, 4], [2, 3], [2, 4], [3, 4]]));
    expect(normalize(combinations([1, 2, 3], 3))).toEqual(normalize([[1, 2, 3]]));
    expect(normalize(combinations([1, 2, 3], 0))).toEqual(normalize([[]]));
    expect(combinations([1, 2], 3)).toEqual([]);
    expect(combinations([...'abcdefghij'], 4)).toHaveLength(210);
  });

  test('never change the input', () => {
    const items = [1, 2, 3, 4];
    subsets(items);
    permutations(items);
    combinations(items, 2);
    expect(items).toEqual([1, 2, 3, 4]);
  });
});
