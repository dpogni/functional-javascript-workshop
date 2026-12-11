# 01 · Base case and recursive case: factorial, sum, countdown

**Stage:** 1 · Thinking recursively · **Level:** Warm-up · **Topic:** Base case, recursive case, the call stack · **File:** `basics.js`

**Builds on:** JavaScript functions.  
**New here:** a function that calls itself. Every recursive function has two parts:

- a **base case**: an input small enough to answer directly, with no further call
- a **recursive case**: answer for `n` using the answer for a *smaller* input

```js
function factorial(n) {
  if (n === 0) return 1;          // base case
  return n * factorial(n - 1);    // recursive case: a smaller problem
}
```

Each call waits on the **call stack** until the call it made returns.
`factorial(3)` waits for `factorial(2)`, which waits for `factorial(1)`,
which waits for `factorial(0)`, which returns `1`. Then the answers unwind:
`1 → 1 → 2 → 6`.

## Your task

In `basics.js`, write three functions **without loops** (`for`, `while`) or
array methods that loop for you (`map`, `reduce`, `Array.from`, ...). Each
one must call itself.

- `factorial(n)`: `n! = n × (n−1) × … × 1`, and `factorial(0)` is `1`.
  Throw a **`RangeError`** for a negative or non-integer `n` (without a check,
  `factorial(-1)` would recurse forever).
- `sumTo(n)`: `1 + 2 + … + n`. `sumTo(0)` is `0`. (No `n * (n + 1) / 2`:
  the point is the recursion.)
- `countDown(n)`: an array from `n` down to `1`. `countDown(3)` is
  `[3, 2, 1]`, `countDown(0)` is `[]`.

For each one, ask: *what's the smallest input, and its answer?* and *if I
already had the answer for `n − 1`, how do I get the answer for `n`?*

## Check it

Press **▶ Run tests**, or `npm run check rec-1`.

<details><summary>Hint</summary>

The answer for `n − 1` is just a function call away:

```js
sumTo(4) === 4 + sumTo(3)
countDown(3) is [3, ...countDown(2)]
```

Then pick the base case so the recursion stops: what does `sumTo(0)` return?
</details>

<details><summary>Topics to read</summary>

- [Recursion (MDN glossary)](https://developer.mozilla.org/en-US/docs/Glossary/Recursion)
- [Functions: recursion (MDN guide)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Functions#recursion)
- [Call stack (MDN glossary)](https://developer.mozilla.org/en-US/docs/Glossary/Call_stack)
</details>

<details><summary>Full explainer (spoilers)</summary>

```js
export function factorial(n) {
  if (!Number.isInteger(n) || n < 0) throw new RangeError(`factorial needs a whole number ≥ 0, got ${n}`);
  if (n === 0) return 1;
  return n * factorial(n - 1);
}

export function sumTo(n) {
  if (n <= 0) return 0;
  return n + sumTo(n - 1);
}

export function countDown(n) {
  if (n <= 0) return [];
  return [n, ...countDown(n - 1)];
}
```

**The recipe** you'll use in every exercise of this track:

1. **Base case first.** What input is so small the answer is obvious?
   (`0`, an empty array, an empty string, a leaf node.)
2. **Trust the recursive call.** Assume `sumTo(n - 1)` already works (the
   "leap of faith"), and only work out how to turn its answer into yours.
3. **Make progress.** Every call must move toward the base case, here
   `n - 1`. A missing or unreachable base case means infinite recursion, which
   in JavaScript ends with `RangeError: Maximum call stack size exceeded`.
   That's why `factorial` checks its input first: `factorial(-1)` or
   `factorial(1.5)` would never reach `0`.

**What happens on the stack.** `sumTo(3)` doesn't add anything until the
bottom is reached: `3 + (2 + (1 + 0))`. Each pending call holds its own `n`
in its own stack frame. Depth `n` means `n` frames, which is why very deep
recursion fails (exercise 24 deals with that).

**Interview angle.** Be ready to trace a call out loud ("`factorial(3)` calls
`factorial(2)`…") and to say the time (`O(n)` calls) and space (`O(n)` stack
frames) of a simple recursion. `countDown` also copies its array at each
level (`O(n²)` in total); passing an accumulator avoids that, but clarity
wins for now.
</details>
