import { deepEqual } from '@ex/rec-08-deep-equal/deepEqual.js';
import { sourceOf, expectNot } from './source.js';

describe('08 · Deep equality', () => {
  test('leaves', () => {
    expect(deepEqual(1, 1)).toBe(true);
    expect(deepEqual('a', 'a')).toBe(true);
    expect(deepEqual(1, '1')).toBe(false);
    expect(deepEqual(null, null)).toBe(true);
    expect(deepEqual(undefined, undefined)).toBe(true);
    expect(deepEqual(null, undefined)).toBe(false);
    expect(deepEqual(NaN, NaN)).toBe(true);
    expect(deepEqual(0, false)).toBe(false);
  });

  test('null is never equal to an object', () => {
    expect(deepEqual(null, {})).toBe(false);
    expect(deepEqual({}, null)).toBe(false);
    expect(deepEqual({ a: null }, { a: {} })).toBe(false);
  });

  test('arrays: same length, equal items, same order', () => {
    expect(deepEqual([], [])).toBe(true);
    expect(deepEqual([1, [2, [3]]], [1, [2, [3]]])).toBe(true);
    expect(deepEqual([1, 2], [2, 1])).toBe(false);
    expect(deepEqual([1, 2], [1, 2, 3])).toBe(false);
    expect(deepEqual([1, 2, 3], [1, 2])).toBe(false);
    expect(deepEqual([NaN], [NaN])).toBe(true);
  });

  test('objects: same keys in any order, equal values', () => {
    expect(deepEqual({}, {})).toBe(true);
    expect(deepEqual({ a: 1, b: { c: [1, 2] } }, { b: { c: [1, 2] }, a: 1 })).toBe(true);
    expect(deepEqual({ a: 1 }, { a: 2 })).toBe(false);
    expect(deepEqual({ a: 1 }, { a: 1, b: 2 })).toBe(false);
    expect(deepEqual({ a: 1, b: 2 }, { a: 1 })).toBe(false);
    expect(deepEqual({ a: { b: { c: 1 } } }, { a: { b: { c: 2 } } })).toBe(false);
  });

  test('a missing key is not the same as a key holding undefined', () => {
    expect(deepEqual({ a: undefined }, {})).toBe(false);
    expect(deepEqual({}, { a: undefined })).toBe(false);
    expect(deepEqual({ a: undefined, b: 1 }, { b: 1, c: undefined })).toBe(false);
  });

  test('arrays are not objects, and prototypes must match', () => {
    expect(deepEqual([], {})).toBe(false);
    expect(deepEqual({ 0: 'a', length: 1 }, ['a'])).toBe(false);
    class A {}
    class B {}
    expect(deepEqual(new A(), new A())).toBe(true);
    expect(deepEqual(new A(), new B())).toBe(false);
    expect(deepEqual(new A(), {})).toBe(false);
  });

  test('Dates compare by time', () => {
    expect(deepEqual(new Date(1000), new Date(1000))).toBe(true);
    expect(deepEqual(new Date(1000), new Date(2000))).toBe(false);
    expect(deepEqual({ when: new Date(5) }, { when: new Date(5) })).toBe(true);
  });

  test('no JSON.stringify', async () => {
    const src = await sourceOf('rec-08-deep-equal', 'deepEqual.js');
    expectNot(src, { pattern: /JSON\./, message: 'JSON' });
  });
});
