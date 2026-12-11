import { stringify } from '@ex/rec-21-stringify/stringify.js';
import { sourceOf, expectNot } from './source.js';

const same = (value) => expect(stringify(value)).toBe(JSON.stringify(value));

describe('21 · Your own JSON.stringify', () => {
  test('primitives', () => {
    [null, true, false, 0, -1, 3.14, 1e21, -0, 42].forEach(same);
  });

  test('NaN and Infinity become null', () => {
    [NaN, Infinity, -Infinity].forEach(same);
    same([NaN, { a: Infinity }]);
  });

  test('strings are quoted and escaped', () => {
    ['', 'hello', 'say "hi"', 'back\\slash', 'line\nbreak', 'tab\there', 'cr\r', '\b\f', 'é ünïcode ✓ 😀'].forEach(same);
  });

  test('other control characters use \\u00XX', () => {
    same('\u0000\u0001\u001f');
    same('bell\u0007');
  });

  test('arrays', () => {
    same([]);
    same([1, 'two', [3, [4, []]], null, true]);
  });

  test('undefined, functions and symbols become null inside arrays', () => {
    same([undefined, () => 1, Symbol('s'), 1]);
  });

  test('objects', () => {
    same({});
    same({ a: 1, b: 'x', c: { d: [1, { e: null }] } });
    same({ 'key with "quotes"': 1, 'new\nline': 2 });
  });

  test('keys holding undefined, functions or symbols are left out', () => {
    same({ a: undefined, b: () => 1, c: Symbol('s'), d: 4 });
    same({ only: undefined });
  });

  test('top-level undefined, functions and symbols give undefined', () => {
    expect(stringify(undefined)).toBeUndefined();
    expect(stringify(() => 1)).toBeUndefined();
    expect(stringify(Symbol('s'))).toBeUndefined();
  });

  test('toJSON is used (Dates, custom objects)', () => {
    same(new Date(Date.UTC(2024, 0, 2, 3, 4, 5)));
    same({ when: new Date(0), money: { toJSON: () => ({ cents: 1999 }) } });
  });

  test('a shared object is written twice; a cycle throws a TypeError', () => {
    const shared = { x: 1 };
    same({ a: shared, b: [shared, shared] });
    const loop = { name: 'loop' };
    loop.self = loop;
    expect(() => stringify(loop)).toThrow(TypeError);
    const deep = { list: [{}] };
    deep.list[0].back = deep;
    expect(() => stringify(deep)).toThrow(TypeError);
  });

  test('bigint throws a TypeError', () => {
    expect(() => stringify(10n)).toThrow(TypeError);
    expect(() => stringify({ a: [1n] })).toThrow(TypeError);
  });

  test('a realistic API payload', () => {
    same({
      id: 'ord_123',
      total: 49.99,
      paid: false,
      items: [
        { sku: 'A-1', qty: 2, note: 'gift "wrap"\nplease', discount: undefined },
        { sku: 'B-2', qty: 1, tags: [], meta: {} },
      ],
      shippedAt: null,
      createdAt: new Date(Date.UTC(2024, 5, 1)),
    });
  });

  test('no JSON', async () => {
    const src = await sourceOf('rec-21-stringify', 'stringify.js');
    expectNot(src, { pattern: /\bJSON\b/, message: 'JSON' });
  });
});
