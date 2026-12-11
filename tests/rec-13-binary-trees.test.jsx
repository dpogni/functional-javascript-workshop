import { insert, inOrder, height, isValidBST, invert } from '@ex/rec-13-binary-trees/bst.js';

const node = (value, left = null, right = null) => ({ value, left, right });
const fromValues = (values) => values.reduce((root, v) => insert(root, v), null);

describe('13 · Binary search trees', () => {
  test('insert builds a BST and returns its root', () => {
    const root = insert(null, 8);
    expect(root).toEqual(node(8));
    expect(insert(root, 3)).toBe(root);
    insert(root, 10);
    insert(root, 6);
    expect(root.left.value).toBe(3);
    expect(root.right.value).toBe(10);
    expect(root.left.right.value).toBe(6);
  });

  test('insert ignores duplicates', () => {
    const root = fromValues([5, 3, 8, 3, 5, 8]);
    expect(inOrder(root)).toEqual([3, 5, 8]);
  });

  test('inOrder returns a BST\'s values sorted', () => {
    expect(inOrder(null)).toEqual([]);
    expect(inOrder(fromValues([8, 3, 10, 1, 6, 14, 4, 7, 13]))).toEqual([1, 3, 4, 6, 7, 8, 10, 13, 14]);
  });

  test('height', () => {
    expect(height(null)).toBe(0);
    expect(height(node(1))).toBe(1);
    expect(height(fromValues([8, 3, 10, 1, 6, 14, 4, 7, 13]))).toBe(4);
    expect(height(fromValues([1, 2, 3, 4, 5]))).toBe(5);
  });

  test('isValidBST accepts valid trees', () => {
    expect(isValidBST(null)).toBe(true);
    expect(isValidBST(node(1))).toBe(true);
    expect(isValidBST(fromValues([8, 3, 10, 1, 6, 14, 4, 7, 13]))).toBe(true);
  });

  test('isValidBST rejects a wrong direct child, and duplicates', () => {
    expect(isValidBST(node(5, node(6)))).toBe(false);
    expect(isValidBST(node(5, null, node(4)))).toBe(false);
    expect(isValidBST(node(5, node(5)))).toBe(false);
  });

  test('isValidBST checks the whole subtree, not just direct children', () => {
    expect(isValidBST(node(5, node(1), node(6, node(4), node(7))))).toBe(false);
    expect(isValidBST(node(10, node(5, null, node(12)), node(15)))).toBe(false);
  });

  test('invert mirrors the tree and leaves the input alone', () => {
    const root = fromValues([4, 2, 7, 1, 3, 6, 9]);
    const before = JSON.parse(JSON.stringify(root));
    const mirrored = invert(root);
    expect(inOrder(mirrored)).toEqual([9, 7, 6, 4, 3, 2, 1]);
    expect(mirrored.left.value).toBe(7);
    expect(mirrored.left.left.value).toBe(9);
    expect(root).toEqual(before);
    expect(mirrored).not.toBe(root);
    expect(invert(null)).toBeNull();
  });
});
