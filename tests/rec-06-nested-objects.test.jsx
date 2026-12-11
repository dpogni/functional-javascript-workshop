import { deepCount, deepMap, deepFreeze } from '@ex/rec-06-nested-objects/nested.js';

const sample = () => ({
  user: { name: 'Ada', tags: ['admin', 'ops'], address: { city: 'London', zip: null } },
  items: [{ id: 1, qty: 2 }, { id: 2, qty: 0 }],
  active: true,
});

describe('06 · Walking nested objects', () => {
  test('deepCount counts leaves at every depth', () => {
    expect(deepCount({ a: 1, b: [2, 3, { c: null }] })).toBe(4);
    expect(deepCount(sample())).toBe(10);
    expect(deepCount([])).toBe(0);
    expect(deepCount({ a: {}, b: [[]] })).toBe(0);
  });

  test('deepCount: a leaf on its own counts 1 (null and undefined included)', () => {
    expect(deepCount(5)).toBe(1);
    expect(deepCount(null)).toBe(1);
    expect(deepCount({ a: undefined })).toBe(1);
  });

  test('deepMap applies fn to every leaf and keeps the shape', () => {
    expect(deepMap({ a: 1, b: [2] }, (n) => n * 10)).toEqual({ a: 10, b: [20] });
    const out = deepMap(sample(), (v) => (typeof v === 'string' ? v.toUpperCase() : v));
    expect(out.user.tags).toEqual(['ADMIN', 'OPS']);
    expect(out.user.address).toEqual({ city: 'LONDON', zip: null });
    expect(Array.isArray(out.items)).toBe(true);
    expect(out.items[1]).toEqual({ id: 2, qty: 0 });
    expect(deepMap(3, (n) => n + 1)).toBe(4);
  });

  test('deepMap never changes the input', () => {
    const input = sample();
    const out = deepMap(input, () => 'x');
    expect(input).toEqual(sample());
    expect(out.user).not.toBe(input.user);
    expect(out.items).not.toBe(input.items);
  });

  test('deepFreeze freezes every container and returns the same value', () => {
    const value = sample();
    expect(deepFreeze(value)).toBe(value);
    expect(Object.isFrozen(value)).toBe(true);
    expect(Object.isFrozen(value.user.address)).toBe(true);
    expect(Object.isFrozen(value.user.tags)).toBe(true);
    expect(Object.isFrozen(value.items[1])).toBe(true);
    expect(deepFreeze(7)).toBe(7);
    expect(deepFreeze(null)).toBe(null);
  });
});
