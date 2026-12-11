# 12 · Flat rows to a tree, and back

**Stage:** 3 · Trees · **Level:** Intermediate · **Topic:** Building a tree from parent ids, then flattening it · **File:** `categories.js` · ★ Interview problem

**Builds on:** tree basics (10), tree search (11).  
**New here:** databases and APIs usually store trees **flat**, with each row
pointing at its parent. The UI needs them **nested**. Converting between the
two is one of the most common recursion questions in front-end interviews.

```js
const rows = [
  { id: 1, parentId: null, name: 'Electronics' },
  { id: 2, parentId: 1, name: 'Phones' },
  { id: 3, parentId: 1, name: 'Laptops' },
  { id: 4, parentId: 2, name: 'Android' },
  { id: 5, parentId: null, name: 'Books' },
];
```

## Your task

In `categories.js`:

- `buildTree(rows)`: an **array of root nodes** (the rows with
  `parentId: null`), each `{ id, name, children }`, where `children` is the
  array of child nodes (empty for leaves). Siblings keep their order from
  `rows`. A row's parent may come *after* it in `rows`.

  ```js
  [
    { id: 1, name: 'Electronics', children: [
      { id: 2, name: 'Phones', children: [{ id: 4, name: 'Android', children: [] }] },
      { id: 3, name: 'Laptops', children: [] },
    ]},
    { id: 5, name: 'Books', children: [] },
  ]
  ```

- `toRows(roots)`: back to flat rows `{ id, parentId, name }`, in
  **depth-first order**: a node, then all of its descendants, then its next
  sibling. (For the rows above: 1, 2, 4, 3, 5.)

`buildTree` must handle a few thousand rows quickly. Index the children by
`parentId` first instead of scanning all the rows for every node.

## Check it

Press **▶ Run tests**, or `npm run check rec-12`.

<details><summary>Hint</summary>

```js
const byParent = new Map();          // parentId → rows with that parent, in order
for (const row of rows) { /* push row into byParent.get(row.parentId) */ }

const build = (parentId) =>
  (byParent.get(parentId) ?? []).map((row) => ({ id: row.id, name: row.name, children: build(row.id) }));

return build(null);
```

`toRows` needs to know each node's parent: give its recursive helper a
`parentId` parameter.
</details>

<details><summary>Topics to read</summary>

- [`Map`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map)
- [`Map.groupBy`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map/groupBy) (a one-line index)
- [Adjacency list](https://en.wikipedia.org/wiki/Adjacency_list)
</details>

<details><summary>Full explainer (spoilers)</summary>

```js
export function buildTree(rows) {
  const byParent = new Map();
  for (const row of rows) {
    if (!byParent.has(row.parentId)) byParent.set(row.parentId, []);
    byParent.get(row.parentId).push(row);
  }
  const build = (parentId) =>
    (byParent.get(parentId) ?? []).map((row) => ({ id: row.id, name: row.name, children: build(row.id) }));
  return build(null);
}

export function toRows(roots, parentId = null, out = []) {
  for (const node of roots) {
    out.push({ id: node.id, parentId, name: node.name });
    toRows(node.children, node.id, out);
  }
  return out;
}
```

**Index, then recurse.** The naïve version calls
`rows.filter((r) => r.parentId === id)` inside the recursion: it scans every
row for every node, `O(n²)`. With 5,000 categories that's 25 million
comparisons. Grouping once into a `Map` makes each lookup `O(1)` and the
whole build `O(n)`. Interviewers almost always ask about this. (`Map.groupBy(rows,
(r) => r.parentId)` does the grouping in one line in modern runtimes.)

**Order comes free.** Rows are pushed into their parent's list in input
order, so siblings stay in order, and a parent that appears later in
`rows` doesn't matter, because nothing is built until all rows are indexed.

**A non-recursive alternative:** create every node first in a `Map` by id,
then loop once more and push each node into its parent's `children`. Also
`O(n)`, and it can't overflow the stack on a very deep tree. Worth
mentioning as a follow-up.

**`toRows`** is pre-order depth-first: push yourself, then recurse into your
children with *your* id as their `parentId`. The shared `out` array is the
accumulator from exercise 9.

**Edge cases to raise:** rows whose parent doesn't exist (orphans: drop them
or treat them as roots?), and **cycles** (`1 → 2 → 1`) which would recurse
forever. Neither is reachable from `build(null)` here, so both are silently
skipped, which may or may not be what the product wants.
</details>
