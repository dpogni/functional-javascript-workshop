# 08 · Deep equality

**Stage:** 2 · Recursion on nested data · **Level:** Intermediate · **Topic:** Comparing two structures in parallel · **File:** `deepEqual.js` · ★ Interview problem

**Builds on:** walking nested objects (6), deep clone (7).  
**New here:** recursing over **two** values at once. `===` only compares
references, so `{ a: 1 } === { a: 1 }` is `false`. Deep equality walks both
structures side by side and compares them leaf by leaf. You've used it in
every test of this workshop: it's what `expect(...).toEqual(...)` does.

## Your task

Write `deepEqual(a, b)` in `deepEqual.js`:

- **leaves**: equal if `a === b`, and also **`NaN` equals `NaN`**
- **arrays**: the same length, and every item deeply equal (in order)
- **plain objects**: the same set of own keys (in **any** order) and each
  value deeply equal. `{ a: undefined }` is **not** equal to `{}`: one has
  the key, the other doesn't
- an array is never equal to an object, and objects with **different
  prototypes** are not equal (`Object.getPrototypeOf`)
- **`Date`s** are equal when they hold the same time
- `null` is only equal to `null`

No `JSON.stringify` (key order breaks it: `{a:1,b:2}` vs `{b:2,a:1}`).

## Check it

Press **▶ Run tests**, or `npm run check rec-8`.

<details><summary>Hint</summary>

Get the cheap cases out of the way first:

```js
if (a === b) return true;
if (Number.isNaN(a) && Number.isNaN(b)) return true;
if (typeof a !== 'object' || typeof b !== 'object' || a === null || b === null) return false;
if (Object.getPrototypeOf(a) !== Object.getPrototypeOf(b)) return false;
```

Then handle `Date`, then compare keys: same count, and every key of `a` is
an own key of `b` (`Object.hasOwn`) with a deeply equal value. Arrays pass
through the same key comparison ("0", "1", … and the count).
</details>

<details><summary>Topics to read</summary>

- [Equality comparisons and sameness](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Equality_comparisons_and_sameness)
- [`Object.keys`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/keys) / [`Object.hasOwn`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/hasOwn)
- [`Number.isNaN`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/isNaN)
</details>

<details><summary>Full explainer (spoilers)</summary>

```js
export function deepEqual(a, b) {
  if (a === b) return true;
  if (Number.isNaN(a) && Number.isNaN(b)) return true;
  if (typeof a !== 'object' || typeof b !== 'object' || a === null || b === null) return false;
  if (Object.getPrototypeOf(a) !== Object.getPrototypeOf(b)) return false;
  if (a instanceof Date) return a.getTime() === b.getTime();

  const keysA = Object.keys(a);
  const keysB = Object.keys(b);
  if (keysA.length !== keysB.length) return false;
  return keysA.every((key) => Object.hasOwn(b, key) && deepEqual(a[key], b[key]));
}
```

**Order of checks = speed + correctness.** `a === b` first catches identical
references instantly (and all equal primitives). The type checks then make
sure the rest of the function only ever sees two non-null objects. The
prototype check rejects array-vs-object (`Array.prototype` vs
`Object.prototype`) and different classes in one line.

**Keys, not just values.** Checking only `a[key] === b[key]` for the keys of
`a` would call `{ a: 1 }` equal to `{ a: 1, extra: 2 }`. The count check plus
`hasOwn` closes that, and also distinguishes `{ a: undefined }` from `{}`
(both have `a` reading as `undefined`).

**`every` short-circuits:** the first unequal child stops the whole
comparison, all the way up the recursion.

**Follow-ups:**

- *`+0` vs `-0`?* `===` says equal; `Object.is` says not. Libraries differ:
  Jest's `toEqual` treats them as equal, `toStrictEqual`… also equal, but
  `Object.is` is what `toBe` uses.
- *Cycles?* Track pairs you're already comparing (a `WeakMap` from `a` to a
  `Set` of `b`s) and assume they're equal while in progress.
- *Maps and Sets?* Compare sizes, then entries (`b.has(key)` for primitive
  keys; object keys need a search).
- *Why does React not do this?* `memo`/`useMemo` compare props with
  `Object.is` (shallow) because a deep comparison on every render can cost
  more than the render it's trying to skip.
</details>
