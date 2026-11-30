# 11 · useEffect with cleanup: useBodyClass

**Stage:** 3 · Refs, effects & custom hooks · **Level:** Warm-up · **Topic:** Effect + cleanup on a shared DOM resource · **File:** `useBodyClass.js`

**Builds on:** effects (9), custom hooks (10). **Set A twin:** #11 useEffect with cleanup: useDocumentTitle.  
**New here:** an effect that edits something **shared** (the `<body>` class list), where cleanup must remove only what *this* hook added.

Modals add `overflow-hidden` to `<body>`, dark mode adds `dark`, a full-screen
editor adds `editor-open`. A hook makes it automatic and leak-free.

## Your task

`export default function useBodyClass(className)`

- Adds `className` to `document.body.classList` after mount.
- When `className` changes: removes the old one, adds the new one.
- On unmount: removes the class it added.
- If the body **already had** the class before the hook added it, leave it
  there on cleanup: it belongs to someone else.
- An empty string or `null` means "no class".
- Re-renders with the same `className` don't touch the body.

## Check it

Press **▶ Run tests**, or `npm run check r2-11`.

<details><summary>Hint</summary>

```js
useEffect(() => {
  if (!className) return;
  const alreadyThere = document.body.classList.contains(className);
  if (!alreadyThere) document.body.classList.add(className);
  return () => {
    if (!alreadyThere) document.body.classList.remove(className);
  };
}, [className]);
```
</details>

<details><summary>Topics to read (official React docs)</summary>

- [Synchronizing with effects](https://react.dev/learn/synchronizing-with-effects)
- [Lifecycle of reactive effects](https://react.dev/learn/lifecycle-of-reactive-effects)
- [`useEffect` reference](https://react.dev/reference/react/useEffect)
</details>

<details><summary>Full explainer (spoilers)</summary>

**Cleanup must undo exactly the setup**

The setup's job is "make sure the class is there". If it was already
there, the setup did nothing, so the cleanup must do nothing too. Recording
`alreadyThere` inside the effect, per run, makes setup and cleanup a matched
pair, which also holds up when two components use the same class.

**Dependency on `className`**

Changing the class runs the previous cleanup (remove old) then the new setup
(add new). No manual diffing needed. That's the effect lifecycle doing the work.

**Shared resources in real apps**

Two modals both adding `overflow-hidden` is the hard version: closing one
would unlock scrolling for the other. Libraries solve it with a counter (add
on 0 → 1, remove on 1 → 0). Worth mentioning in an interview as a follow-up.
</details>
