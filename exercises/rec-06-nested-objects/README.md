# 06 · Walking nested objects: count, map, freeze

**Stage:** 2 · Recursion on nested data · **Level:** Beginner · **Topic:** Objects and arrays together, leaves vs containers · **File:** `nested.js`

**Builds on:** nested arrays (5).  
**New here:** real data mixes **objects and arrays** (think of an API
response or a config file). Every value is either a **container** (a plain
object or an array, which you recurse into) or a **leaf** (anything else:
numbers, strings, booleans, `null`, `undefined`).

```js
const isContainer = (value) => value !== null && typeof value === 'object';
// careful: typeof null === 'object'
```

`Object.values(value)` gives the children of either kind of container.

## Your task

In `nested.js` (all the inputs are plain objects, arrays and leaves):

- `deepCount(value)`: how many leaves there are, at any depth.
  `deepCount({ a: 1, b: [2, 3, { c: null }] })` is `4`. A leaf on its own
  counts as `1`; an empty object or array counts `0`.
- `deepMap(value, fn)`: the same shape, with every leaf replaced by
  `fn(leaf)`. Arrays stay arrays, objects stay objects (with the same keys),
  and the input is never changed:
  `deepMap({ a: 1, b: [2] }, (n) => n * 10)` → `{ a: 10, b: [20] }`.
- `deepFreeze(value)`: [`Object.freeze`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/freeze)
  the value and every container inside it (freeze only goes one level deep
  by itself), then return the same value.

## Check it

Press **▶ Run tests**, or `npm run check rec-6`.

<details><summary>Hint</summary>

All three have the same skeleton:

```js
if (!isContainer(value)) return /* the leaf case */;
// container: do something with each child, recursively
```

For `deepMap`, start from `Array.isArray(value) ? [] : {}` and fill in
`result[key] = deepMap(child, fn)` for each `[key, child]` of
`Object.entries(value)`.
</details>

<details><summary>Topics to read</summary>

- [`typeof`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/typeof) (and why `typeof null === 'object'`)
- [`Object.entries`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/entries)
- [`Object.freeze`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/freeze), including its "deep freezing" example
</details>

<details><summary>Full explainer (spoilers)</summary>

```js
const isContainer = (value) => value !== null && typeof value === 'object';

export function deepCount(value) {
  if (!isContainer(value)) return 1;
  let count = 0;
  for (const child of Object.values(value)) count += deepCount(child);
  return count;
}

export function deepMap(value, fn) {
  if (!isContainer(value)) return fn(value);
  const result = Array.isArray(value) ? [] : {};
  for (const [key, child] of Object.entries(value)) result[key] = deepMap(child, fn);
  return result;
}

export function deepFreeze(value) {
  if (!isContainer(value)) return value;
  for (const child of Object.values(value)) deepFreeze(child);
  return Object.freeze(value);
}
```

**Leaf vs container** is the base case vs recursive case of almost every
"walk a JSON value" problem. Writing `isContainer` once keeps the
`typeof null` trap in one place.

**`Object.entries` treats arrays as objects** whose keys are `'0'`, `'1'`, …
That's why `deepMap` can fill an array with `result['0'] = ...`, and one loop
handles both kinds of container.

**Order in `deepFreeze`.** Freezing children before the parent or after
both work here. Freezing doesn't stop you *reading* children, only changing
them. What matters is visiting every container. (A cyclic object would make
this recurse forever; exercise 7 shows how to track what you've visited.)

**Where you meet this:** sanitising API responses (trim every string),
redacting secrets in logs (replace every value under a `password` key),
immutable state in tests, translating every string in a locale file.
</details>
