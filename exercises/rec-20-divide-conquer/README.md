# 20 · Divide and conquer: binary search and merge sort

**Stage:** 5 · Divide and conquer · **Level:** Intermediate · **Topic:** Split in half, solve each half, combine · **File:** `sorting.js` · ★ Interview problem

**Builds on:** halving (4), branching (14).  
**New here:** **divide and conquer**: split the problem into halves, solve
each half recursively, then combine the answers. When the halves are
independent and the combine step is cheap, you get `O(log n)` or
`O(n log n)` algorithms.

- **Binary search** throws away half the (sorted) array at every step:
  `log₂(1,000,000) ≈ 20` comparisons.
- **Merge sort** sorts each half, then **merges** two sorted lists in one pass.

## Your task

In `sorting.js`:

- `binarySearch(sorted, target)`: the index of `target` in an ascending
  array, or `-1`. Recursive, with `lo` / `hi` bounds (don't `slice`: then
  the indexes would be wrong, and slicing copies). **Keep the
  `countCall('binarySearch')` line**: a 100,000-item search must take at
  most 20 calls.
- `mergeSort(items, compare = (a, b) => a - b)`: a **new**, sorted array
  (don't change the input), without `sort` / `toSorted`. It must be
  **stable**: items that compare equal keep their original order, and it
  should sort 50,000 numbers in a blink.

## Check it

Press **▶ Run tests**, or `npm run check rec-20`.

<details><summary>Hint</summary>

```js
export function binarySearch(sorted, target, lo = 0, hi = sorted.length - 1) {
  countCall('binarySearch');
  if (lo > hi) return -1;                   // empty range: not here
  const mid = Math.floor((lo + hi) / 2);
  // equal → found; target smaller → search lo..mid-1; bigger → mid+1..hi
}
```

Merge sort: arrays of 0 or 1 items are sorted. Otherwise sort
`items.slice(0, mid)` and `items.slice(mid)`, then merge with two indexes,
always taking the smaller front item. For stability, on a tie take from the
**left**: `compare(left[i], right[j]) <= 0`.
</details>

<details><summary>Topics to read</summary>

- [Binary search](https://en.wikipedia.org/wiki/Binary_search_algorithm)
- [Merge sort](https://en.wikipedia.org/wiki/Merge_sort)
- [Divide-and-conquer algorithm](https://en.wikipedia.org/wiki/Divide-and-conquer_algorithm)
- [Sort stability (`Array.prototype.sort`)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort#sort_stability)
</details>

<details><summary>Full explainer (spoilers)</summary>

```js
import { countCall } from './callCounter.js';

export function binarySearch(sorted, target, lo = 0, hi = sorted.length - 1) {
  countCall('binarySearch');
  if (lo > hi) return -1;
  const mid = Math.floor((lo + hi) / 2);
  if (sorted[mid] === target) return mid;
  return sorted[mid] < target
    ? binarySearch(sorted, target, mid + 1, hi)
    : binarySearch(sorted, target, lo, mid - 1);
}

function merge(left, right, compare) {
  const out = [];
  let i = 0, j = 0;
  while (i < left.length && j < right.length) {
    out.push(compare(left[i], right[j]) <= 0 ? left[i++] : right[j++]);
  }
  return out.concat(left.slice(i), right.slice(j));
}

export function mergeSort(items, compare = (a, b) => a - b) {
  if (items.length <= 1) return items.slice();
  const mid = Math.floor(items.length / 2);
  return merge(mergeSort(items.slice(0, mid), compare), mergeSort(items.slice(mid), compare), compare);
}
```

**Divide, conquer, combine.** Binary search divides and discards one half,
so the combine step is nothing: `O(log n)`. Merge sort keeps *both* halves:
`log n` levels of splitting, and each level merges `n` items in total, so
`O(n log n)`, in the worst case too (unlike quicksort's `O(n²)` worst case).

**Off-by-one discipline.** With an inclusive range `[lo, hi]`, the base case
is `lo > hi` (empty), and the recursive calls exclude `mid`
(`mid + 1` / `mid - 1`). Mixing inclusive and exclusive ends is the classic
binary-search bug: an infinite loop or a missed element.
`Math.floor((lo + hi) / 2)` is fine in JavaScript; in languages with
fixed-size integers, `lo + (hi - lo) / 2` avoids overflow, a well-known
follow-up.

**Stability** matters when sorting by one key after another (sort by name,
then stably by department, and names stay sorted within each department).
`<= 0` takes the left item on ties, and the left half holds the earlier
items, so equal items never swap. `Array.prototype.sort` has been required
to be stable since ES2019.

**Talking points:** merge sort needs `O(n)` extra memory; it's the basis of
TimSort (V8's `sort`), which finds already-sorted runs and merges them.
Quicksort partitions in place instead. Both recurse to depth `O(log n)`, so
stack depth is never a problem here, unlike the linear recursions earlier.
</details>
