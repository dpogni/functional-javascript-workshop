# 15 · Subsets, permutations, combinations

**Stage:** 4 · Branching recursion · **Level:** Intermediate · **Topic:** Choose / don't choose: generating every possibility · **File:** `combinatorics.js` · ★ Interview problem

**Builds on:** branching calls (14).  
**New here:** using branching to **generate** every possibility. Each step
makes a choice (take this item or not; which item goes next) and recurses
for each option. This is the backbone of **backtracking**, and these three
are asked constantly.

```
subsets([a, b]):        take a?  yes → take b?  yes → [a, b]
                                               no  → [a]
                                 no  → take b?  yes → [b]
                                               no  → []
```

## Your task

In `combinatorics.js` (items are distinct; the order of the results doesn't
matter, but each result keeps the items' original relative order where
stated):

- `subsets(items)`: all `2ⁿ` subsets (the "power set"), including `[]` and
  the whole list. Items inside a subset keep their original order:
  `subsets([1, 2, 3])` contains `[1, 3]`, never `[3, 1]`.
- `permutations(items)`: all `n!` orderings. `permutations([])` is `[[]]`.
- `combinations(items, k)`: all subsets of exactly `k` items (in original
  order). `combinations(items, 0)` is `[[]]`; `k` bigger than the list gives
  `[]`.

Never change the input array.

## Check it

Press **▶ Run tests**, or `npm run check rec-15`.

<details><summary>Hint</summary>

**Subsets:** the subsets of `[first, ...rest]` are the subsets of `rest`,
plus each of those with `first` added in front.

**Permutations:** for each item, put it first, then append every permutation
of *the other items*.

```js
for (let i = 0; i < items.length; i++) {
  const others = [...items.slice(0, i), ...items.slice(i + 1)];
  for (const perm of permutations(others)) result.push([items[i], ...perm]);
}
```

**Combinations:** either `first` is in (then pick `k − 1` from `rest`) or it
isn't (pick `k` from `rest`).
</details>

<details><summary>Topics to read</summary>

- [Power set](https://en.wikipedia.org/wiki/Power_set)
- [Permutation](https://en.wikipedia.org/wiki/Permutation) / [Combination](https://en.wikipedia.org/wiki/Combination)
- [Backtracking](https://en.wikipedia.org/wiki/Backtracking)
</details>

<details><summary>Full explainer (spoilers)</summary>

```js
export function subsets(items) {
  if (items.length === 0) return [[]];
  const [first, ...rest] = items;
  const without = subsets(rest);
  return [...without, ...without.map((s) => [first, ...s])];
}

export function permutations(items) {
  if (items.length <= 1) return [items.slice()];
  const result = [];
  for (let i = 0; i < items.length; i++) {
    const others = [...items.slice(0, i), ...items.slice(i + 1)];
    for (const perm of permutations(others)) result.push([items[i], ...perm]);
  }
  return result;
}

export function combinations(items, k) {
  if (k === 0) return [[]];
  if (items.length < k) return [];
  const [first, ...rest] = items;
  return [...combinations(rest, k - 1).map((c) => [first, ...c]), ...combinations(rest, k)];
}
```

**Include / exclude.** Subsets and combinations both split on "is `first`
in or out?". That binary choice doubles the results at each level, which is
why there are `2ⁿ` subsets. Combinations prune the tree: stop once `k`
reaches 0 (one way: pick nothing), or when there aren't enough items left.

**"Which one goes next?"** Permutations branch `n` ways, then `n − 1`, …,
giving `n!` leaves. The `others` array is "every item not used yet".

**The backtracking form** builds one candidate in a shared array, and undoes
each choice after exploring it. It avoids creating intermediate arrays:

```js
function subsets(items) {
  const result = [], current = [];
  (function explore(i) {
    if (i === items.length) return result.push([...current]);
    current.push(items[i]); explore(i + 1);   // choose
    current.pop();          explore(i + 1);   // un-choose
  })(0);
  return result;
}
```

**Complexity** is set by the output: `O(n · 2ⁿ)` for subsets, `O(n · n!)`
for permutations. No algorithm can beat the size of what it must return, so
say that in an interview when asked "can you make it faster?". The answer is
usually "only by generating fewer results" (pruning, as in exercise 19).
</details>
