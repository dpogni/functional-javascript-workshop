import { buildTree, toRows } from '@ex/rec-12-build-tree/categories.js';

const rows = () => [
  { id: 1, parentId: null, name: 'Electronics' },
  { id: 2, parentId: 1, name: 'Phones' },
  { id: 3, parentId: 1, name: 'Laptops' },
  { id: 4, parentId: 2, name: 'Android' },
  { id: 5, parentId: null, name: 'Books' },
];

const tree = () => [
  {
    id: 1,
    name: 'Electronics',
    children: [
      { id: 2, name: 'Phones', children: [{ id: 4, name: 'Android', children: [] }] },
      { id: 3, name: 'Laptops', children: [] },
    ],
  },
  { id: 5, name: 'Books', children: [] },
];

describe('12 · Flat rows to a tree, and back', () => {
  test('buildTree nests rows under their parents', () => {
    expect(buildTree(rows())).toEqual(tree());
  });

  test('buildTree: empty input, and a parent listed after its children', () => {
    expect(buildTree([])).toEqual([]);
    const shuffled = [rows()[3], rows()[1], rows()[4], rows()[0], rows()[2]];
    const out = buildTree(shuffled);
    expect(out.map((n) => n.id)).toEqual([5, 1]);
    expect(out[1].children.map((n) => n.id)).toEqual([2, 3]);
    expect(out[1].children[0].children[0].name).toBe('Android');
  });

  test('toRows flattens depth-first: node, descendants, then next sibling', () => {
    expect(toRows(tree())).toEqual([
      { id: 1, parentId: null, name: 'Electronics' },
      { id: 2, parentId: 1, name: 'Phones' },
      { id: 4, parentId: 2, name: 'Android' },
      { id: 3, parentId: 1, name: 'Laptops' },
      { id: 5, parentId: null, name: 'Books' },
    ]);
    expect(toRows([])).toEqual([]);
  });

  test('round trip', () => {
    expect(buildTree(toRows(tree()))).toEqual(tree());
  });

  test('buildTree is fast on thousands of rows (index by parent first)', () => {
    const many = [{ id: 0, parentId: null, name: 'root' }];
    for (let id = 1; id < 20_000; id++) many.push({ id, parentId: Math.floor((id - 1) / 4), name: `c${id}` });
    const start = performance.now();
    const out = buildTree(many);
    const elapsed = performance.now() - start;
    expect(out).toHaveLength(1);
    expect(toRows(out)).toHaveLength(20_000);
    expect(elapsed).toBeLessThan(400);
  });
});
