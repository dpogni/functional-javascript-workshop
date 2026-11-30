# 22 · useReducer basics: play queue

**Stage:** 7 · Reducers & forms · **Level:** Intermediate · **Topic:** Reducers with reordering · **File:** `Queue.jsx`

**Builds on:** immutable arrays (3). **Set A twin:** #22 useReducer basics: shopping cart.  
**New here:** reducer actions that **reorder** an array immutably (move up / move down), and boundary cases that must return the same state.

A music app's "Up next" queue: add songs, reorder them, remove them.

## Your task

`Queue.jsx` exports:

**`initialQueue`** = `{ songs: [] }` (songs are `{ id, title, seconds }`)

**`queueReducer(state, action)`**, pure, never mutating:
| action | effect |
| --- | --- |
| `{ type: 'ADD', song }` | append it (the same song can be queued twice, so give each entry a unique `key`: `` `${song.id}-${n}` ``, see the hint) |
| `{ type: 'REMOVE', key }` | remove that entry |
| `{ type: 'MOVE_UP', key }` / `{ type: 'MOVE_DOWN', key }` | swap with its neighbour; at the top/bottom return the **same** state |
| `{ type: 'CLEAR' }` | empty the queue |
| anything else | the same state object |

**`formatDuration(totalSeconds)`** → `m:ss` (e.g. `450` → `7:30`)

**`default function Queue({ library })`**, built on `useReducer`:
- an **Add `<title>`** button per library song
- each queued entry: an `<li>` with the title, and buttons
  `Move <title> up`, `Move <title> down`, `Remove <title>` (aria-labels)
- `data-testid="total"`: `Total <m:ss>`; **Clear queue** button; `Queue is empty`

## Check it

Press **▶ Run tests**, or `npm run check r2-22`.

<details><summary>Hint</summary>

Entries need their own identity: ``{ ...song, key: `${song.id}-${state.added}` }``,
with an `added` counter kept in state (so the reducer stays pure: no global
counter, no `Date.now()`). Then `initialQueue` is `{ songs: [], added: 0 }`.
The tests only check `songs`. To swap: copy the array, then
`[next[i], next[i - 1]] = [next[i - 1], next[i]]`.
</details>

<details><summary>Topics to read (official React docs)</summary>

- [Extracting state logic into a reducer](https://react.dev/learn/extracting-state-logic-into-a-reducer)
- [`useReducer` reference](https://react.dev/reference/react/useReducer)
- [Updating arrays in state](https://react.dev/learn/updating-arrays-in-state)
</details>

<details><summary>Full explainer (spoilers)</summary>

**Moving immutably**

```js
case 'MOVE_UP': {
  const i = state.songs.findIndex((s) => s.key === action.key);
  if (i <= 0) return state;                       // top already (or missing): same state
  const songs = [...state.songs];
  [songs[i - 1], songs[i]] = [songs[i], songs[i - 1]];
  return { ...state, songs };
}
```
The swap mutates `songs`, but `songs` is a fresh copy. The previous state's
array is untouched.

**Returning the same state for no-ops**

Moving the top song up changes nothing. Returning `state` itself (not a copy)
tells React there's nothing to render, and it's what the tests check.

**Keys for duplicate entries**

The same song queued twice needs two identities, both for `REMOVE` and for
React's list `key`. Generating them inside the reducer from a counter *in
state* keeps the reducer pure: same input, same output.
</details>
