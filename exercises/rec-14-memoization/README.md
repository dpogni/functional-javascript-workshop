# 14 · Memoization: from exponential to linear

**Stage:** 4 · Branching recursion · **Level:** Intermediate · **Topic:** Overlapping subproblems, caching results, `memoize(fn)` · **File:** `memo.js`

**Builds on:** fast power (4): "don't compute the same thing twice".  
**New here:** functions that call themselves **more than once**. Each call
branches into two, so the number of calls can explode. The classic:

```js
function fib(n) {
  if (n < 2) return n;
  return fib(n - 1) + fib(n - 2);
}
```

`fib(30)` makes **2.7 million** calls, and `fib(70)` would take hours, yet
there are only 71 different questions being asked (`fib(0)` … `fib(70)`).
The same subproblems are solved again and again. **Memoization** stores
each answer the first time and looks it up after that.

## Your task

`memo.js` already has working but slow versions of `fib` and `gridPaths`.
**Keep the `countCall(...)` lines**: the test counts calls, and stops your
code (with an error) if it makes far too many.

1. Make `fib(n)` make at most about `2n` calls (`fib(70)` must return
   `190392490709135`).
2. `gridPaths(rows, cols)` counts the ways to walk from the top-left to the
   bottom-right cell of a grid, moving only **right** or **down**. Make it
   memoized too: `gridPaths(18, 18)` is `2333606220`, in a few hundred calls.
3. Write `memoize(fn)`, a reusable wrapper: it returns a function that
   calls `fn` only the first time it sees a given list of arguments, and
   returns the cached result after that. Use `JSON.stringify(args)` as the
   cache key. Each `memoize` call gets its own cache.

## Check it

Press **▶ Run tests**, or `npm run check rec-14`.

<details><summary>Hint</summary>

```js
const fibCache = new Map();
export function fib(n) {
  countCall('fib');
  if (n < 2) return n;
  if (fibCache.has(n)) return fibCache.get(n);
  const result = fib(n - 1) + fib(n - 2);
  fibCache.set(n, result);
  return result;
}
```

For `gridPaths`, the cache key needs both numbers: `` `${rows},${cols}` ``.
`memoize(fn)` returns `(...args) => { const key = JSON.stringify(args); … }`.
</details>

<details><summary>Topics to read</summary>

- [Memoization](https://en.wikipedia.org/wiki/Memoization)
- [Closures (MDN)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Closures): how `memoize` keeps a private cache
- [`useMemo`](https://react.dev/reference/react/useMemo): React's per-component cousin
</details>

<details><summary>Full explainer (spoilers)</summary>

```js
import { countCall } from './callCounter.js';

const fibCache = new Map();
export function fib(n) {
  countCall('fib');
  if (n < 2) return n;
  if (fibCache.has(n)) return fibCache.get(n);
  const result = fib(n - 1) + fib(n - 2);
  fibCache.set(n, result);
  return result;
}

const gridCache = new Map();
export function gridPaths(rows, cols) {
  countCall('gridPaths');
  if (rows === 1 || cols === 1) return 1;
  const key = `${rows},${cols}`;
  if (!gridCache.has(key)) gridCache.set(key, gridPaths(rows - 1, cols) + gridPaths(rows, cols - 1));
  return gridCache.get(key);
}

export function memoize(fn) {
  const cache = new Map();
  return (...args) => {
    const key = JSON.stringify(args);
    if (!cache.has(key)) cache.set(key, fn(...args));
    return cache.get(key);
  };
}
```

**When does memoization help?** When a recursion has **overlapping
subproblems**: different branches ask the same question. Draw the call tree
of `fib(5)` and you'll see `fib(3)` twice and `fib(2)` three times. With a
cache, each distinct question is computed once, and the cost becomes
*(number of distinct states) × (work per state)*: 71 × O(1) for `fib(70)`,
18 × 18 for the grid. Exponential → polynomial.

**Where the base case goes.** `gridPaths` returns `1` for a single row or
column (only one way: straight along it). The *state* is `(rows, cols)`, so
the cache key must include both. Forgetting part of the state in the key is
the #1 memoization bug (exercise 17 has a version of it).

**`memoize` and recursion.** `memoize(fib)` only caches the *outer* call: the
original `fib` still calls the original `fib` inside. To memoize a recursive
function with the wrapper, the function must call the memoized version:

```js
const fastFib = memoize((n) => (n < 2 ? n : fastFib(n - 1) + fastFib(n - 2)));
```

**This is dynamic programming.** Memoization is the *top-down* form: recurse
naturally, cache answers. *Bottom-up* fills a table from the smallest state
upward with a loop (`fib` with two variables uses O(1) memory). Interviewers
often ask for one, then the other.

**Talking points:** cache size (unbounded caches leak memory: LRU limits it),
`JSON.stringify` keys (break for functions, `undefined`, objects with the
same contents in a different key order, or class instances), and React's
`useMemo` (a cache of size one, per component, keyed by the dependency array).
</details>
