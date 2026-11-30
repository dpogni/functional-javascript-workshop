# 33 · Code review: sales report

**Stage:** 9 · Code review · **Level:** Intermediate · **Topic:** Stale memo deps, in-place `reverse()` · **File:** `SalesReport.jsx` · ★ Interview problem

**Builds on:** `useMemo` (6), `useCallback` (7). **Set A twin:** #33 Code review: invoice editor.  
**New here:** a mutation that only misbehaves the **second** time: `reverse()` on a memoized array flips the cached value.

## The pull request

> **PR #866 · Sales report**
>
> Lists sales above a minimum amount, newest first by default (toggle for
> oldest first), formats amounts in the `currency` prop, and exports the
> visible rows. Everything is memoized.

## Your task

`SalesReport.jsx` has **4 problems**, all invisible on first load.

1. **Review first.** Read the code without running it. Above each problem,
   add `// REVIEW: <what's wrong>. <Why it matters>. <What to do instead>.`
2. **Then fix it.** The grader checks the PR's promises; compare your comments
   with the model review in the Full explainer.

## What the PR promises (checked by the grader)

- Rows with `amount >= Minimum amount` are shown; changing the minimum
  updates the list.
- **Newest first** (default, checked) shows the latest date first; unticking it
  shows oldest first. Toggling any number of times gives the right order.
- Amounts are formatted in the current `currency` prop (`$120.00`, `€120.00`).
- **Export** calls the current `onExport` prop with the ids of the visible rows,
  in the order shown. The `sales` prop is never modified.

## Check it

Press **▶ Run tests**, or `npm run check r2-33`.

<details><summary>Hint</summary>

For each memo hook, list what it reads and compare with its dependencies.
Then ask what `Array.prototype.reverse` returns, and what it does to the
array it's called on, *especially if that array is a cached memo result*.
</details>

<details><summary>Topics to read (official React docs)</summary>

- [`useMemo` reference](https://react.dev/reference/react/useMemo)
- [`useCallback` reference](https://react.dev/reference/react/useCallback)
- [`Array.prototype.toReversed` (MDN)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/toReversed)
</details>

<details><summary>Full explainer (spoilers)</summary>

**Model review**

**1. `rows` is missing `minAmount` in its dependencies.** *Bug.*

> `// REVIEW: The filter reads minAmount but only depends on sales, so
> changing the minimum does nothing. Deps: [sales, minAmount].`

**2. `rows.reverse()` inside `useMemo`.** *Bug.*

> `// REVIEW: reverse() reverses the memoized rows array in place. The first
> toggle looks right; afterwards "oldest first" returns the already-reversed
> cache. Use rows.toReversed() or [...rows].reverse().`

This one is nasty because it depends on history: the cached `rows` is shared
between renders, so mutating it changes what *later* renders see.

**3. The currency formatter's `useMemo` has `[]`.** *Bug.*

> `// REVIEW: Reads currency but never updates when it changes. Deps: [currency].`

**4. `handleExport` has `[]` but reads `ordered` and `onExport`.** *Bug.*

> `// REVIEW: Exports the rows from the first render and calls the first
> onExport forever. Deps: [ordered, onExport].`

**Is memoization even needed here?** Probably not for a few hundred rows.
"Remove the `useMemo`s" is a valid review suggestion, and it removes three of
these four bugs.
</details>
