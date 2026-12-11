# 05 · Nested arrays: deep sum and flatten

**Stage:** 2 · Recursion on nested data · **Level:** Beginner · **Topic:** Recursing into nested structures, depth limits · **File:** `flatten.js` · ★ Interview problem

**Builds on:** recursion on arrays (3).  
**New here:** data that's nested to an **unknown depth**. A loop can walk
one level; recursion handles "an item might itself be a list of items, which
might…" naturally. This is where recursion stops being an exercise and becomes
the right tool.

```js
[1, [2, [3, [4]], 5]]
```

From now on, **loops are fine for the items of one level**. Use recursion
for the nesting.

## Your task

In `flatten.js`:

- `deepSum(nested)`: add up every number in a nested array.
  `deepSum([1, [2, [3, [4]], 5]])` is `15`; `deepSum([])` is `0`.
- `flatten(items, depth = Infinity)`: a **new** array with nested arrays
  spread into it, up to `depth` levels deep.
  - `flatten([1, [2, [3, [4]]]])` → `[1, 2, 3, 4]`
  - `flatten([1, [2, [3, [4]]]], 1)` → `[1, 2, [3, [4]]]`
  - `flatten(items, 0)` → a shallow copy
  - non-array items (objects, strings, `null`, ...) are kept as they are
  - never change the input

No `Array.prototype.flat`, and no tricks with `toString` / `join` / `JSON`.
This is a top-10 front-end interview question (often as "implement
`Array.prototype.flat`").

## Check it

Press **▶ Run tests**, or `npm run check rec-5`.

<details><summary>Hint</summary>

For each item: if it's an array **and** there's depth left, flatten it with
`depth - 1` and push all of the results; otherwise push the item itself.

```js
for (const item of items) {
  if (Array.isArray(item) && depth > 0) result.push(...flatten(item, depth - 1));
  else result.push(item);
}
```

`deepSum` is the same shape: numbers add themselves, arrays add their deep sum.
</details>

<details><summary>Topics to read</summary>

- [`Array.isArray`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/isArray)
- [`Array.prototype.flat`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/flat) (what you're re-implementing)
- [Spread syntax](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Spread_syntax)
</details>

<details><summary>Full explainer (spoilers)</summary>

```js
export function deepSum(nested) {
  let total = 0;
  for (const item of nested) total += Array.isArray(item) ? deepSum(item) : item;
  return total;
}

export function flatten(items, depth = Infinity) {
  const result = [];
  for (const item of items) {
    if (Array.isArray(item) && depth > 0) result.push(...flatten(item, depth - 1));
    else result.push(item);
  }
  return result;
}
```

**Loop across, recurse down.** The loop handles the *breadth* of one level;
the recursive call handles the *depth*. The base case is implicit: an array
with no nested arrays makes no further calls.

**`depth` as a budget.** Each level down spends one unit. `Infinity - 1` is
still `Infinity`, so the default flattens everything with no special case.
At `depth === 0` arrays are pushed as-is, which also makes `flatten(x, 0)` a
shallow copy, exactly like `[].flat(0)`.

**A `reduce` version**, often seen in interviews:

```js
const flatten = (items, depth = Infinity) =>
  items.reduce((acc, item) =>
    Array.isArray(item) && depth > 0 ? acc.concat(flatten(item, depth - 1)) : acc.concat([item]), []);
```

It's shorter but copies `acc` at every step (`concat` returns a new array),
so it's `O(n²)`. Note `acc.concat([item])`, not `acc.concat(item)`: `concat`
would flatten an array `item` one level by itself.

**Follow-ups an interviewer may ask:**

- *Iterative version?* Use your own stack: start with `[...items]` reversed,
  pop an item, and if it's an array push its children (reversed) back on.
  This survives arrays nested 100,000 deep, where recursion overflows the
  call stack (exercise 24).
- *Sparse arrays?* `flat` skips holes (`[1, , 3]`); `for...of` reads them
  as `undefined`. Mention it, rarely required.
- *Why not `String(items).split(',')`?* It turns every value into a string
  and breaks on strings that contain commas, objects, `null`...
</details>
