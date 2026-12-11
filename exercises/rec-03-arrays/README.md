# 03 · Recursion on arrays: sum, max, contains, count

**Stage:** 1 · Thinking recursively · **Level:** Warm-up · **Topic:** Head and tail, or an index that moves · **File:** `arrays.js`

**Builds on:** shrinking a string (2).  
**New here:** the same idea on arrays. An array is its first item plus the
rest of the array:

```js
const [first, ...rest] = items;   // or: items[0] and items.slice(1)
```

The base case is the **empty array**. Instead of making a new, shorter array
at every step, you can also pass an **index** that moves along the original
one:

```js
function sum(numbers, i = 0) {
  if (i === numbers.length) return 0;
  return numbers[i] + sum(numbers, i + 1);
}
```

## Your task

In `arrays.js`, recursively, **without loops** or array methods that loop for
you (`reduce`, `includes`, `filter`, `Math.max(...items)`, ...):

- `sum(numbers)`: the total; `0` for `[]`.
- `max(numbers)`: the largest number; **`undefined`** for `[]`.
- `contains(items, value)`: `true` if any item `=== value`. Stop as soon
  as you find it.
- `countWhere(items, predicate)`: how many items `predicate(item)` returns
  truthy for.

Each one must call itself. They should all handle arrays of a few thousand
items.

## Check it

Press **▶ Run tests**, or `npm run check rec-3`.

<details><summary>Hint</summary>

`max` needs a different base case: a one-item array's max is that item.

```js
max([3, 9, 4]) === Math.max(3, max([9, 4]))   // Math.max with two arguments is fine
```

Handle `[]` (return `undefined`) before that.
For `contains`, use `||` so the recursion stops at the first match:
`items[i] === value || contains(...)`.
</details>

<details><summary>Topics to read</summary>

- [Destructuring with rest (`[first, ...rest]`)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Destructuring_assignment#rest_property)
- [Default parameters](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Default_parameters)
- [Logical OR short-circuiting](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Logical_OR#short-circuit_evaluation)
</details>

<details><summary>Full explainer (spoilers)</summary>

```js
export function sum(numbers, i = 0) {
  if (i >= numbers.length) return 0;
  return numbers[i] + sum(numbers, i + 1);
}

export function max(numbers, i = 0) {
  if (i >= numbers.length) return undefined;
  if (i === numbers.length - 1) return numbers[i];
  return Math.max(numbers[i], max(numbers, i + 1));
}

export function contains(items, value, i = 0) {
  if (i >= items.length) return false;
  return items[i] === value || contains(items, value, i + 1);
}

export function countWhere(items, predicate, i = 0) {
  if (i >= items.length) return 0;
  return (predicate(items[i]) ? 1 : 0) + countWhere(items, predicate, i + 1);
}
```

**Index vs. slice.** `[first, ...rest]` reads beautifully but copies the rest
of the array at every level: `O(n²)` work for an `n`-item array. An index
parameter with a default value keeps it `O(n)`, and callers never see it
(`sum([1, 2, 3])` still works). Interviewers like hearing you notice this.

**Choosing base cases.** `sum` of nothing is `0` (the identity for `+`), and
`count` of nothing is `0` too. `max` of nothing has no sensible number, so it
returns `undefined`, and a one-item array is its own max.
(`Math.max()` with no arguments returns `-Infinity`, another valid choice for
an identity.)

**Short-circuiting** in `contains`: once `items[i] === value` is true, `||`
returns without making the recursive call, so the recursion stops early.

**Depth.** These recurse once per item, so a 100,000-item array would hit the
call-stack limit. For flat lists a loop is the right tool in real code. The
point here is the pattern, which you'll need for *nested* data, where
recursion really shines (exercises 5–13).
</details>
