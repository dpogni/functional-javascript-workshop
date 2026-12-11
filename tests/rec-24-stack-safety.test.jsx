import { flattenDeep, maxDepth, trampoline, sumTo } from '@ex/rec-24-stack-safety/deep.js';

const DEEP = 100_000;

describe('24 · Explicit stacks and trampolines', () => {
  test('flattenDeep keeps left-to-right order', () => {
    expect(flattenDeep([])).toEqual([]);
    expect(flattenDeep([1, [2, [3, [4]], 5], [[6]], 7])).toEqual([1, 2, 3, 4, 5, 6, 7]);
    expect(flattenDeep([[], [[]], 'a', [null, [undefined]]])).toEqual(['a', null, undefined]);
  });

  test('flattenDeep survives 100,000 levels of nesting', () => {
    // [0, [1, [2, [3, …]], -1] …]: each level holds i, then the deeper level, then -i
    let nested = [DEEP];
    for (let i = DEEP - 1; i >= 1; i--) nested = [i, nested, -i];
    const out = flattenDeep(nested);
    expect(out).toHaveLength(2 * DEEP - 1);
    expect(out[0]).toBe(1);
    expect(out[DEEP - 1]).toBe(DEEP);
    expect(out[DEEP]).toBe(-(DEEP - 1));
    expect(out.at(-1)).toBe(-1);
  });

  test('maxDepth on small trees', () => {
    const n = (value, ...children) => ({ value, children });
    expect(maxDepth(n(1))).toBe(1);
    expect(maxDepth(n(1, n(2), n(3, n(4, n(5)), n(6))))).toBe(4);
  });

  test('maxDepth survives a 100,000-deep chain', () => {
    let tree = { value: 0, children: [] };
    for (let i = 1; i < DEEP; i++) tree = { value: i, children: [{ value: -i, children: [] }, tree] };
    expect(maxDepth(tree)).toBe(DEEP);
  });

  test('trampoline keeps calling returned functions', () => {
    const countdown = trampoline(function down(n) {
      return n === 0 ? 'done' : () => down(n - 1);
    });
    expect(countdown(0)).toBe('done');
    expect(countdown(5)).toBe('done');
    expect(countdown(DEEP * 3)).toBe('done');
    const add = trampoline((a, b) => a + b);
    expect(add(2, 3)).toBe(5);
  });

  test('sumTo(1,000,000) works through the trampoline', () => {
    expect(sumTo(0)).toBe(0);
    expect(sumTo(4)).toBe(10);
    expect(sumTo(1_000_000)).toBe(500000500000);
  });
});
