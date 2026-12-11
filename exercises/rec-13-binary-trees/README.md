# 13 · Binary search trees: insert, in-order, validate, invert

**Stage:** 3 · Trees · **Level:** Intermediate · **Topic:** left / right, in-order traversal, passing bounds down · **File:** `bst.js` · ★ Interview problem

**Builds on:** tree basics (10).  
**New here:** **binary** trees: each node has at most two children, `left`
and `right` (`null` when missing). In a **binary search tree (BST)**,
everything in a node's left subtree is smaller than it, and everything in its
right subtree is larger. That makes searching `O(height)`, like binary search
on a sorted array.

```js
//        8
//      /   \
//     3     10
//    / \      \
//   1   6      14
{ value: 8, left: { value: 3, left: …, right: … }, right: { value: 10, left: null, right: … } }
```

With binary trees, `null` (an empty tree) is the natural base case.

## Your task

In `bst.js` (a tree is a node `{ value, left, right }` or `null`):

- `insert(root, value)`: insert into the BST and return the root (a new
  node when `root` is `null`). Smaller values go left, larger go right;
  **ignore duplicates**.
- `inOrder(root)`: the values in **in-order**: left subtree, node, right
  subtree. For a BST that's sorted order.
- `height(root)`: nodes on the longest root-to-leaf path; `null` → `0`.
- `isValidBST(root)`: is it a valid BST (strictly smaller on the left,
  strictly larger on the right, **for the whole subtree**, not just the
  direct children)?
- `invert(root)`: a **new** tree, mirrored: every node's `left` and
  `right` swapped. Don't change the input. (Yes, *that* famous question.)

## Check it

Press **▶ Run tests**, or `npm run check rec-13`.

<details><summary>Hint</summary>

The trap in `isValidBST` is checking only `left.value < value < right.value`.
This tree passes that check but isn't a BST: `4` is in 5's right subtree, yet
smaller than 5.

```
    5
   / \
  1   6
     / \
    4   7
```

Pass the allowed range down instead: `check(node, min, max)`. Going left,
the node's value becomes the new `max`; going right, the new `min`. Start
with `-Infinity, Infinity`.
</details>

<details><summary>Topics to read</summary>

- [Binary search tree](https://en.wikipedia.org/wiki/Binary_search_tree)
- [Tree traversal: in-order, pre-order, post-order](https://en.wikipedia.org/wiki/Tree_traversal#Depth-first_search)
</details>

<details><summary>Full explainer (spoilers)</summary>

```js
export function insert(root, value) {
  if (root === null) return { value, left: null, right: null };
  if (value < root.value) root.left = insert(root.left, value);
  else if (value > root.value) root.right = insert(root.right, value);
  return root;
}

export function inOrder(root) {
  if (root === null) return [];
  return [...inOrder(root.left), root.value, ...inOrder(root.right)];
}

export function height(root) {
  if (root === null) return 0;
  return 1 + Math.max(height(root.left), height(root.right));
}

export function isValidBST(root, min = -Infinity, max = Infinity) {
  if (root === null) return true;
  if (root.value <= min || root.value >= max) return false;
  return isValidBST(root.left, min, root.value) && isValidBST(root.right, root.value, max);
}

export function invert(root) {
  if (root === null) return null;
  return { value: root.value, left: invert(root.right), right: invert(root.left) };
}
```

**`null` as the base case** makes binary-tree code very compact: no checks
for "does this node have a left child?" because calling on a missing child
just returns the empty answer (`[]`, `0`, `true`, `null`).

**`insert` returns the subtree root.** `root.left = insert(root.left, value)`
lets the bottom call create the new node and hands it back for the parent to
attach. The same "return the new subtree" idea gives you immutable inserts
(copy the nodes along the path) and is how persistent data structures work.

**Passing constraints down** (`min`, `max`) is the key idea in
`isValidBST`: each node must respect *every* ancestor, and the bounds carry
that information without looking back up. An equally good answer: do an
in-order traversal and check it's strictly increasing.

**Traversal orders:** pre-order (node, left, right) copies a tree;
in-order (left, node, right) reads a BST sorted; post-order (left, right,
node) is for when children must be done first, like computing `height`, or
deleting a tree.

**Follow-ups:** a BST built from sorted input degenerates into a linked list
(height `n`, every operation `O(n)`, and recursive code overflows the stack).
Self-balancing trees (AVL, red-black) fix that; you only need to know they
exist.
</details>
