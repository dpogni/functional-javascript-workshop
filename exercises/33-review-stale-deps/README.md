# 33 · Code review: invoice editor

**Stage:** 9 · Code review · **Level:** Intermediate · **Topic:** Stale `useMemo` / `useCallback` dependencies · **File:** `Invoice.jsx` · ★ Interview problem

**Builds on:** `useMemo` (06), `useCallback` and stale closures (07, 15).  
**New here:** auditing dependency arrays line by line, and spotting a mutation
hidden inside a "harmless" memoized calculation.

## The pull request

> **PR #558 · Invoice editor: sort lines, add a note, submit**
>
> Shows the invoice lines, sortable by name or price, with the total including
> tax. The user can add a note and submit. Calculations are memoized with
> `useMemo`/`useCallback` for performance.

## Your task

`Invoice.jsx` is the code under review. It has **4 problems**. None of them
shows up when you first load the page: each appears only after something
*changes*.

1. **Review first.** Read the code without running it. Above each problem, add
   `// REVIEW: <what's wrong>. <Why it matters>. <What to do instead>.`
2. **Then fix it.** Compare your comments with the model review in the Full
   explainer.

## What the PR promises (checked by the grader)

- Lines are sorted by the **Sort by** choice (name by default), and re-sort
  when it changes.
- The `items` prop is never modified (it may be frozen).
- The total (`$64.90` in the example) includes tax and follows new `items` and a new `taxRate`.
- **Submit invoice** calls the **current** `onSubmit` prop with
  `{ note, total }`, where `note` is exactly what's typed now.

## Check it

```bash
npm run check 33
```

<details><summary>Hint</summary>

For each `useMemo` / `useCallback`, list every variable from the component
(props, state, other derived values) that appears inside the function. Then
compare that list with the dependency array. Separately: what does
`Array.prototype.sort` return, and what does it do to the array it's called on?
</details>

<details><summary>Topics to read (official React docs)</summary>

- [`useMemo` reference](https://react.dev/reference/react/useMemo)
- [`useCallback` reference](https://react.dev/reference/react/useCallback)
- [Removing effect dependencies (the same rules apply to memo hooks)](https://react.dev/learn/removing-effect-dependencies)
- [Updating arrays in state (non-mutating methods)](https://react.dev/learn/updating-arrays-in-state)
</details>

<details><summary>Full explainer (spoilers)</summary>

**Model review**

**1. `items.sort(...)` mutates the `items` prop.** *Bug.*

> `// REVIEW: .sort() sorts in place, so this reorders the parent's array (and
> throws if it's frozen). The parent's data changes order behind its back.
> Sort a copy: [...items].sort(...), or items.toSorted(...).`

**2. `sortedItems` is missing `sortBy` in its dependencies.** *Bug.*

> `// REVIEW: The calculation reads sortBy but the deps only list items, so
> choosing "Price" returns the cached name-sorted list. Deps: [items, sortBy].`

**3. `total` is missing `taxRate`.** *Bug.*

> `// REVIEW: Reads taxRate but only depends on subtotal: a new tax rate shows
> the new percentage next to the old total. Deps: [subtotal, taxRate].`

**4. `handleSubmit` is missing `note` and `onSubmit`.** *Bug.*

> `// REVIEW: The callback captures note and onSubmit from the render where it
> was created, so it submits an empty (or outdated) note and can call an old
> onSubmit. Deps: [onSubmit, note, total].`

**The rule**

A dependency array is not a list of "things that should trigger a recalculation".
It is a *complete* list of the reactive values the function reads: props, state
and anything derived from them. Leaving one out doesn't make the code faster. It
returns a stale cached value, which is the worst kind of bug: correct on first
load, wrong after interaction. The `react-hooks/exhaustive-deps` ESLint rule
flags all three of #2–#4, so in a review it's fair to ask "why is the lint rule
disabled or ignored here?"

If adding the correct dependencies makes a callback change too often, the fix is
to read less (an updater function, as in 32) or to move the value into a ref
(as in 18). Leaving the dependency out is never the fix.

**Is the memoization even needed?**

Probably not. Summing three lines is cheaper than `useMemo`'s own bookkeeping,
and `handleSubmit` goes to a plain `<button>`, so its identity doesn't matter.
In a review it's fair to say: "These memo hooks add risk (stale deps) and no
measurable benefit; plain calculations would be simpler." That's often the best
fix, and interviewers like hearing it. Keep `useMemo` for genuinely expensive
work or values passed to memoized children and effect dependencies.

**Looks suspicious, but is fine**

- `a[sortBy] > b[sortBy] ? 1 : -1` works for both strings and numbers here
  (it never returns 0, which is fine when keys are unique). `localeCompare`
  would be better for user-facing names.
</details>
