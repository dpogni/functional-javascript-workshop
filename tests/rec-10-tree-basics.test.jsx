import { countNodes, sumValues, maxDepth, leaves } from '@ex/rec-10-tree-basics/tree.js';
import { sourceOf, expectRecursive } from './source.js';

const n = (value, ...children) => ({ value, children });
const small = () => n(1, n(2), n(3, n(4)));
const big = () => n(10, n(5, n(1), n(2, n(7, n(8)))), n(3), n(-4, n(6), n(9, n(0))));
const chain = (depth) => (depth === 1 ? n(depth) : n(depth, chain(depth - 1)));

describe('10 · Tree basics', () => {
  test('countNodes', () => {
    expect(countNodes(n(1))).toBe(1);
    expect(countNodes(small())).toBe(4);
    expect(countNodes(big())).toBe(11);
  });

  test('sumValues', () => {
    expect(sumValues(n(7))).toBe(7);
    expect(sumValues(small())).toBe(10);
    expect(sumValues(big())).toBe(47);
  });

  test('maxDepth counts nodes on the longest path', () => {
    expect(maxDepth(n(1))).toBe(1);
    expect(maxDepth(small())).toBe(3);
    expect(maxDepth(big())).toBe(5);
    expect(maxDepth(chain(50))).toBe(50);
  });

  test('leaves, left to right', () => {
    expect(leaves(n(1))).toEqual([1]);
    expect(leaves(small())).toEqual([2, 4]);
    expect(leaves(big())).toEqual([1, 8, 3, 6, 0]);
  });

  test('each one is recursive', async () => {
    expectRecursive(await sourceOf('rec-10-tree-basics', 'tree.js'), 'countNodes', 'sumValues', 'maxDepth', 'leaves');
  });
});
