import { flattenObject, unflatten } from '@ex/rec-09-object-paths/paths.js';

const sample = () => ({
  user: { name: 'Ada', tags: ['admin', 'ops'], address: { city: 'London', zip: null } },
  items: [{ id: 1, options: { gift: true } }, { id: 2, options: {} }],
  empty: [],
  count: 0,
});

describe('09 · Object paths', () => {
  test('flattenObject: dot paths to every leaf', () => {
    expect(flattenObject({ a: 1, b: { c: 2, d: { e: 3 } } })).toEqual({ a: 1, 'b.c': 2, 'b.d.e': 3 });
  });

  test('flattenObject: array items use their index', () => {
    expect(flattenObject({ tags: ['a', 'b'], list: [{ x: 1 }] })).toEqual({ 'tags.0': 'a', 'tags.1': 'b', 'list.0.x': 1 });
  });

  test('flattenObject keeps empty objects / arrays, and null, as values', () => {
    expect(flattenObject(sample())).toEqual({
      'user.name': 'Ada',
      'user.tags.0': 'admin',
      'user.tags.1': 'ops',
      'user.address.city': 'London',
      'user.address.zip': null,
      'items.0.id': 1,
      'items.0.options.gift': true,
      'items.1.id': 2,
      'items.1.options': {},
      empty: [],
      count: 0,
    });
    expect(flattenObject({})).toEqual({});
  });

  test('unflatten builds nested objects', () => {
    expect(unflatten({ a: 1, 'b.c': 2, 'b.d.e': 3 })).toEqual({ a: 1, b: { c: 2, d: { e: 3 } } });
  });

  test('unflatten: number segments create arrays', () => {
    const out = unflatten({ 'tags.0': 'a', 'tags.1': 'b', 'list.0.x': 1 });
    expect(Array.isArray(out.tags)).toBe(true);
    expect(out).toEqual({ tags: ['a', 'b'], list: [{ x: 1 }] });
  });

  test('round trip: unflatten(flattenObject(x)) equals x', () => {
    expect(unflatten(flattenObject(sample()))).toEqual(sample());
    const nested = { a: [[1, 2], [3, { b: [4] }]] };
    expect(unflatten(flattenObject(nested))).toEqual(nested);
  });

  test('flattenObject never changes the input', () => {
    const input = sample();
    flattenObject(input);
    expect(input).toEqual(sample());
  });
});
