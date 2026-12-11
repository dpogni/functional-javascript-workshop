# 10 · Trees: count, sum, depth, leaves

**Stage:** 3 · Trees · **Level:** Beginner · **Topic:** Tree nodes and children, the shape of every tree recursion · **File:** `tree.js`

**Builds on:** nested data (5–6).  
**New here:** **trees**, the data structure recursion was made for. A tree
node has a value and a list of child nodes, and each child is the root of a
smaller tree:

```js
const tree = {
  value: 1,
  children: [
    { value: 2, children: [] },
    { value: 3, children: [{ value: 4, children: [] }] },
  ],
};
```

Folders on disk, the DOM, React's component tree, comment threads, org
charts and menus are all trees. Almost every tree function has this shape:

```js
function f(node) {
  // combine node.value with f(child) for each child
}
```

A node with no children is a **leaf**; for a leaf the loop runs zero times,
so it's usually the base case without any `if`.

## Your task

In `tree.js` (every node has `value` and a `children` array, possibly empty):

- `countNodes(tree)`: how many nodes. The tree above has 4.
- `sumValues(tree)`: the sum of every node's `value` (10 above).
- `maxDepth(tree)`: the number of nodes on the longest root-to-leaf path. A
  single node has depth `1`; the tree above has depth `3`.
- `leaves(tree)`: the values of the leaf nodes, left to right
  (`[2, 4]` above).

## Check it

Press **▶ Run tests**, or `npm run check rec-10`.

<details><summary>Hint</summary>

```js
export function countNodes(node) {
  let count = 1;                                   // this node
  for (const child of node.children) count += countNodes(child);
  return count;
}
```

`maxDepth` is `1 + ` the deepest child (or `1` with no children).
`leaves` returns `[node.value]` for a leaf, otherwise all of the children's
leaves joined together.
</details>

<details><summary>Topics to read</summary>

- [Tree (data structure)](https://en.wikipedia.org/wiki/Tree_(data_structure))
- [Depth-first search](https://en.wikipedia.org/wiki/Depth-first_search)
- [`Math.max`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/max) with spread arguments
</details>

<details><summary>Full explainer (spoilers)</summary>

```js
export function countNodes(node) {
  let count = 1;
  for (const child of node.children) count += countNodes(child);
  return count;
}

export function sumValues(node) {
  let total = node.value;
  for (const child of node.children) total += sumValues(child);
  return total;
}

export function maxDepth(node) {
  let deepest = 0;
  for (const child of node.children) deepest = Math.max(deepest, maxDepth(child));
  return 1 + deepest;
}

export function leaves(node) {
  if (node.children.length === 0) return [node.value];
  return node.children.flatMap(leaves);
}
```

**One template, four answers.** Each function does "something with this
node" plus "combine the answers from the children". Count adds `1`, sum adds
the value, depth takes the max, leaves concatenates lists. Once you see the
template, most tree questions are about choosing the combine step.

**The base case is hiding.** For a leaf, `node.children` is empty, the loop
does nothing, and the function returns `1`, `node.value` or `1 + 0`. Only
`leaves` needs an explicit check, because a leaf's answer (`[value]`) is
different from "combine no children" (`[]`).

**Depth-first, pre-order.** These visit a node, then each child's whole
subtree, left to right. That's **depth-first search**, the order recursion
gives you for free. Breadth-first (level by level) needs a queue instead.

**Complexity:** every node is visited once: `O(n)` time, and stack depth
equal to the tree's height (balanced: `O(log n)`, a long chain: `O(n)`).
</details>
