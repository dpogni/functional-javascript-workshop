# 6 · useMemo: leaderboard

**Stage:** 2 · Context & memoization · **Level:** Warm-up · **Topic:** `useMemo` with several dependencies · **File:** `Leaderboard.jsx`

**Builds on:** derived values (2). **Set A twin:** #6 useMemo: don't redo expensive work.  
**New here:** memoizing a calculation that depends on a prop **and** a piece of state, while an unrelated piece of state changes freely.

`Leaderboard.jsx` already works, but it calls the expensive `slowRank` on
every render, including when you tick **Compact** (which has nothing to do
with the ranking).

## Your task

Keep the behaviour and markup:

- `export default function Leaderboard({ players })`, players being
  `{ name, score }` objects.
- A **Minimum score** number input filters players (via `slowRank`, which
  also sorts by score, highest first). Keep using `slowRank` from
  `./slowRank.js`; don't edit it.
- A **Compact** checkbox toggles `data-compact` on the list.

Make it efficient:
- Toggling **Compact** does **not** call `slowRank`.
- Changing **Minimum score** calls it exactly **once**.
- A new `players` array is ranked again (don't over-cache).

## Check it

Press **▶ Run tests**, or `npm run check r2-6`.

<details><summary>Hint</summary>

`const ranked = useMemo(() => slowRank(players, minScore), [players, minScore]);`
</details>

<details><summary>Topics to read (official React docs)</summary>

- [`useMemo` reference](https://react.dev/reference/react/useMemo)
- [Skipping expensive recalculations](https://react.dev/reference/react/useMemo#skipping-expensive-recalculations)
</details>

<details><summary>Full explainer (spoilers)</summary>

**Dependencies are everything the calculation reads**

`slowRank(players, minScore)` reads `players` and `minScore`, so both go in
the array. `compact` doesn't, so toggling it reuses the cached result. Missing
`minScore` would freeze the filter, and missing `players` would ignore new data.

**Should the number input be parsed?**

`<input type="number">` still gives a string. Store the number
(`Number(e.target.value)`) so the dependency compares by value: `5` vs `'5'`
would also work, but comparing parsed numbers is clearer.

**When not to bother**

For a list of ten players, plain code is fine. `useMemo` earns its keep when
the calculation is measurably slow, or when its result is passed to memoized
children or used in effect dependencies.
</details>
