# 7 · React.memo + useCallback: emoji bar

**Stage:** 2 · Context & memoization · **Level:** Warm-up · **Topic:** `memo` / `useCallback` with a callback that needs the latest state · **File:** `ChatComposer.jsx`

**Builds on:** `useMemo` (6). **Set A twin:** #7 React.memo + useCallback: one stable child.  
**New here:** a memoized child whose callback must **append to the latest text**, the stale-closure trap that stable callbacks walk straight into.

`ChatComposer.jsx` works, but `EmojiBar` re-renders on every keystroke even
though it never changes.

## Your task

Keep the behaviour and markup:

- A textarea labelled **Message**, and `EmojiBar` with three emoji buttons
  (aria-labels `Insert 👍`, `Insert 🎉`, `Insert ❤️`). Clicking one appends that
  emoji to the message.
- **Do not remove** `trackRender('emoji-bar')` in `EmojiBar`.

Make it efficient:
- Typing in the message re-renders `EmojiBar` **zero** times.
- Inserting an emoji re-renders `EmojiBar` **zero** times.
- Inserting must append to the **current** message, however it got there.

## Check it

Press **▶ Run tests**, or `npm run check r2-7`.

<details><summary>Hint</summary>

`memo` on `EmojiBar`, and
`const insert = useCallback((emoji) => setText((t) => t + emoji), []);`
Without the updater form, a `[]` callback would append to the message from
the first render (empty).
</details>

<details><summary>Topics to read (official React docs)</summary>

- [`memo` reference](https://react.dev/reference/react/memo)
- [`useCallback` reference](https://react.dev/reference/react/useCallback)
- [Updating state based on the previous state](https://react.dev/reference/react/useState#updating-state-based-on-the-previous-state)
</details>

<details><summary>Full explainer (spoilers)</summary>

**Same pair, same trap**

`memo` skips the child when props are unchanged; `useCallback` keeps the
`onPick` function unchanged. With `[]` dependencies the callback is created
once, so it must not read `text` directly. The updater `setText((t) => t + emoji)`
reads the latest value at update time.

**How to spot this in review**

`useCallback(() => setX(x + …), [])` is almost always a bug: it reads `x`
but doesn't list it. The fix is the updater form, not adding `x` to the
dependencies (that would recreate the callback on every keystroke and
defeat `memo`).
</details>
