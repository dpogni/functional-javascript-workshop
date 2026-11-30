# 13 · Stop wasteful re-renders: playlist

**Stage:** 4 · Render performance · **Level:** Intermediate · **Topic:** `memo` rows, stable callbacks, structural sharing · **File:** `Playlist.jsx` · ★ Interview problem

**Builds on:** `memo` + `useCallback` (7). **Set A twin:** #13 Stop wasteful list re-renders.  
**New here:** the list version again, with two callbacks per row and a piece of parent state that every row *displays* indirectly.

`Playlist.jsx` works, but liking one song, or switching shuffle on, re-renders
every row.

## Your task

Keep the behaviour and markup:

- `export default function Playlist({ initialSongs })`, songs being
  `{ id, title, liked }`.
- Each row (`SongRow`) shows the title, a like button
  (`aria-label="Like <title>"` / `"Unlike <title>"`, `aria-pressed`) and a remove
  button (`aria-label="Remove <title>"`).
- A **Shuffle: off/on** button toggles an unrelated setting.
- `data-testid="liked-count"` shows `N liked`.
- **Don't remove** `trackRender(song.id)` in `SongRow`.

Make it efficient:
- Toggling shuffle re-renders **zero** rows.
- Liking a song re-renders **only that row**.
- Removing a song re-renders **zero** of the remaining rows.
- Liking and removing still work correctly, repeatedly.

## Check it

Press **▶ Run tests**, or `npm run check r2-13`.

<details><summary>Hint</summary>

`memo(SongRow)`; both callbacks wrapped in `useCallback(..., [])` with
functional updates; pass them straight through (the row calls
`onLike(song.id)`). Return the same object for untouched songs in `map`.
</details>

<details><summary>Topics to read (official React docs)</summary>

- [`memo` reference](https://react.dev/reference/react/memo)
- [`useCallback` reference](https://react.dev/reference/react/useCallback)
- [Updating arrays in state](https://react.dev/learn/updating-arrays-in-state)
</details>

<details><summary>Full explainer (spoilers)</summary>

**Why removing re-renders nothing (once fixed)**

`filter` returns a new array but keeps the *same objects* for the songs that
remain, and `onRemove` is stable. So every remaining row gets identical props
and `memo` skips it. The removed row simply unmounts.

**Two callbacks, same rule**

Each callback passed to a memoized row must be stable, and each must use the
updater form to avoid reading stale `songs`. Missing either on just one of
them defeats `memo` for every row.

**The liked count is derived**

`songs.filter((s) => s.liked).length` in the parent. Rows don't need it, so
it doesn't affect their props at all.
</details>
