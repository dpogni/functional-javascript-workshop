# 11 · Tree search: find, breadcrumbs, filter a menu

**Stage:** 3 · Trees · **Level:** Intermediate · **Topic:** Returning early, building a path, pruning a tree · **File:** `menu.js`

**Builds on:** tree basics (10).  
**New here:** three things tree problems keep asking for:

1. **stopping early** when you've found what you're looking for
2. building the **path** to a node on the way back up (breadcrumbs)
3. returning a **new, pruned tree** (search-as-you-type in a sidebar)

The data is a navigation menu. Here, `children` is **optional**: leaf items
don't have it.

```js
const menu = {
  id: 'root', label: 'Home', children: [
    { id: 'docs', label: 'Docs', children: [
      { id: 'hooks', label: 'Hooks' },
      { id: 'state', label: 'Managing state' },
    ]},
    { id: 'blog', label: 'Blog' },
  ],
};
```

## Your task

In `menu.js`:

- `findById(tree, id)`: the node with that `id`, or `null`. Stop searching
  as soon as it's found.
- `pathTo(tree, id)`: the **labels** from the root down to that node
  (`pathTo(menu, 'hooks')` → `['Home', 'Docs', 'Hooks']`), or `null` if
  it's not in the tree.
- `filterTree(tree, predicate)`: a new tree with only the nodes for which
  `predicate(node)` is true, **plus their ancestors** (so the result is
  still connected). `null` if nothing matches. A matching node's children
  are filtered too: they stay only if they match or lead to a match. Nodes
  that end up with no children have no `children` key. Never change the
  input.

  ```js
  filterTree(menu, (n) => n.label.includes('state'))
  // { id: 'root', label: 'Home', children: [
  //   { id: 'docs', label: 'Docs', children: [{ id: 'state', label: 'Managing state' }] } ] }
  ```

## Check it

Press **▶ Run tests**, or `npm run check rec-11`.

<details><summary>Hint</summary>

`findById`: check this node; then for each child, `const found =
findById(child, id); if (found) return found;`, and `null` after the loop.

`pathTo`: same shape, but a found path from a child gets this node's label
put in front: `return [node.label, ...childPath]`.

`filterTree`: filter the children first (recursively, dropping the `null`s).
Keep this node if it matches **or** any child survived.
</details>

<details><summary>Topics to read</summary>

- [Optional chaining / nullish coalescing](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing) (`node.children ?? []`)
- [Spread syntax in object literals](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Spread_syntax#spread_in_object_literals)
- [Destructuring with rest (`{ children, ...rest }`)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Destructuring_assignment#rest_property)
</details>

<details><summary>Full explainer (spoilers)</summary>

```js
export function findById(node, id) {
  if (node.id === id) return node;
  for (const child of node.children ?? []) {
    const found = findById(child, id);
    if (found) return found;
  }
  return null;
}

export function pathTo(node, id) {
  if (node.id === id) return [node.label];
  for (const child of node.children ?? []) {
    const path = pathTo(child, id);
    if (path) return [node.label, ...path];
  }
  return null;
}

export function filterTree(node, predicate) {
  const { children = [], ...rest } = node;
  const kept = children.map((child) => filterTree(child, predicate)).filter(Boolean);
  if (kept.length > 0) return { ...rest, children: kept };
  return predicate(node) ? rest : null;
}
```

**Early return through the recursion.** `findById` returns from the loop the
moment a child reports success, and that `return` happens at every level on
the way up, so no other branch is explored. Using `forEach` here is a common
bug: `return` inside its callback doesn't leave the outer function.

**Paths are built on the way back.** The deepest call returns `['Hooks']`,
its parent returns `['Docs', 'Hooks']`, and so on. No level needs to know
the depth, and failed branches return `null` without allocating anything.
(The alternative is passing the path *down* and copying it, like the prefix
in exercise 9.)

**Pruning = post-order.** `filterTree` must hear back from its children
before deciding about itself, because an ancestor of a match survives even if
it doesn't match. That's **post-order** (children first), whereas
`findById` is **pre-order** (check yourself first).

**Immutability.** `{ children = [], ...rest }` copies every other field
into a new object, so the input tree is untouched, which is exactly what you
need when the input is React state and the filter runs on every keystroke.
</details>
