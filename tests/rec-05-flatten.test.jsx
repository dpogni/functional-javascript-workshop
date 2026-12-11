import { deepSum, flatten } from '@ex/rec-05-flatten/flatten.js';
import { sourceOf, expectNot } from './source.js';

describe('05 · Deep sum and flatten', () => {
  test('deepSum adds numbers at every depth', () => {
    expect(deepSum([])).toBe(0);
    expect(deepSum([1, 2, 3])).toBe(6);
    expect(deepSum([1, [2, [3, [4]], 5]])).toBe(15);
    expect(deepSum([[[[]]], [[[10]]]])).toBe(10);
  });

  test('flatten flattens every level by default', () => {
    expect(flatten([])).toEqual([]);
    expect(flatten([1, 2])).toEqual([1, 2]);
    expect(flatten([1, [2, [3, [4]]], 5])).toEqual([1, 2, 3, 4, 5]);
    expect(flatten([[[]], [[[]]]])).toEqual([]);
  });

  test('flatten respects the depth argument', () => {
    const nested = [1, [2, [3, [4]]]];
    expect(flatten(nested, 1)).toEqual([1, 2, [3, [4]]]);
    expect(flatten(nested, 2)).toEqual([1, 2, 3, [4]]);
    expect(flatten(nested, 0)).toEqual([1, [2, [3, [4]]]]);
  });

  test('flatten keeps non-array items as they are', () => {
    const obj = { a: [1, 2] };
    expect(flatten(['a,b', [null, [undefined, obj]], 0, ''])).toEqual(['a,b', null, undefined, obj, 0, '']);
    expect(flatten([[obj]])[0]).toBe(obj);
  });

  test('flatten returns a new array and never changes the input', () => {
    const inner = [2, [3]];
    const input = [1, inner];
    const out = flatten(input, 0);
    expect(out).not.toBe(input);
    flatten(input);
    expect(input).toEqual([1, [2, [3]]]);
    expect(input[1]).toBe(inner);
  });

  test('no .flat(), toString, join or JSON tricks', async () => {
    const src = await sourceOf('rec-05-flatten', 'flatten.js');
    expectNot(src, { pattern: /\.flat\s*\(|\.flatMap\s*\(|JSON\.|\.toString\s*\(|\.join\s*\(|String\s*\(/, message: 'flat / toString / join / JSON' });
  });
});
