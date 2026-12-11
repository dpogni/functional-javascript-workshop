import { deepClone } from '@ex/rec-07-deep-clone/deepClone.js';
import { sourceOf, expectNot } from './source.js';

describe('07 · Deep clone', () => {
  test('leaves come back as they are', () => {
    const fn = () => 1;
    const sym = Symbol('s');
    for (const v of [1, 'a', true, null, undefined, 10n, sym, fn]) expect(deepClone(v)).toBe(v);
  });

  test('arrays and objects are copied at every level', () => {
    const original = { a: 1, list: [1, { b: [2, 3] }], nested: { deep: { deeper: 'x' } } };
    const copy = deepClone(original);
    expect(copy).toEqual(original);
    expect(copy).not.toBe(original);
    expect(copy.list).not.toBe(original.list);
    expect(copy.list[1]).not.toBe(original.list[1]);
    expect(copy.nested.deep).not.toBe(original.nested.deep);
    copy.list[1].b.push(4);
    copy.nested.deep.deeper = 'changed';
    expect(original.list[1].b).toEqual([2, 3]);
    expect(original.nested.deep.deeper).toBe('x');
    expect(Array.isArray(copy.list)).toBe(true);
  });

  test('keeps keys whose value is undefined', () => {
    const copy = deepClone({ a: undefined });
    expect('a' in copy).toBe(true);
  });

  test('Dates are copied, not shared', () => {
    const original = { when: new Date('2024-01-02T03:04:05Z') };
    const copy = deepClone(original);
    expect(copy.when).toBeInstanceOf(Date);
    expect(copy.when).not.toBe(original.when);
    expect(copy.when.getTime()).toBe(original.when.getTime());
  });

  test('Maps and Sets are copied deeply', () => {
    const inner = { n: 1 };
    const original = { map: new Map([['k', inner]]), set: new Set([inner, 2]) };
    const copy = deepClone(original);
    expect(copy.map).toBeInstanceOf(Map);
    expect(copy.map).not.toBe(original.map);
    expect(copy.map.get('k')).toEqual({ n: 1 });
    expect(copy.map.get('k')).not.toBe(inner);
    expect(copy.set).toBeInstanceOf(Set);
    expect(copy.set.size).toBe(2);
    expect(copy.set.has(inner)).toBe(false);
  });

  test('class instances keep their prototype', () => {
    class Point {
      constructor(x, y) {
        this.x = x;
        this.y = y;
      }
      length() {
        return Math.hypot(this.x, this.y);
      }
    }
    const copy = deepClone({ p: new Point(3, 4) });
    expect(copy.p).toBeInstanceOf(Point);
    expect(copy.p.length()).toBe(5);
  });

  test('handles cycles', () => {
    const node = { name: 'a', children: [] };
    node.self = node;
    node.children.push({ parent: node });
    const copy = deepClone(node);
    expect(copy).not.toBe(node);
    expect(copy.self).toBe(copy);
    expect(copy.children[0].parent).toBe(copy);
  });

  test('shared references stay shared in the copy', () => {
    const shared = { v: 1 };
    const copy = deepClone({ a: shared, b: shared, list: [shared] });
    expect(copy.a).not.toBe(shared);
    expect(copy.a).toBe(copy.b);
    expect(copy.list[0]).toBe(copy.a);
  });

  test('no structuredClone or JSON', async () => {
    const src = await sourceOf('rec-07-deep-clone', 'deepClone.js');
    expectNot(src, { pattern: /structuredClone|JSON\./, message: 'structuredClone / JSON' });
  });
});
