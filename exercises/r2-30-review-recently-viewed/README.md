# 30 · Code review: recently viewed

**Stage:** 9 · Code review · **Level:** Beginner · **Topic:** Lazy init, side effects in render, mutation · **File:** `RecentlyViewed.jsx` · ★ Interview problem

**Builds on:** effects (11), immutable updates (3). **Set A twin:** #30 Code review: settings panel.  
**New here:** the same three gotchas as Set A #30 in a new disguise, so you practise recognising them, not remembering one file.

## The pull request

> **PR #820 · "Recently viewed" products**
>
> Shows the products you looked at recently (newest first, up to 5, not
> including the one you're on), remembers them across visits, and reports each
> product view to analytics. Items can be removed; the panel can be hidden.

## Your task

`RecentlyViewed.jsx` has **3 problems**.

1. **Review first.** Read the code without running it. Above each problem,
   add `// REVIEW: <what's wrong>. <Why it matters>. <What to do instead>.`
2. **Then fix it.** The grader checks the PR's promises; compare your comments
   with the model review in the Full explainer.

`recentStore.js` is a helper (not part of the PR). Don't change it.

## What the PR promises (checked by the grader)

- Reading the saved list is slow: it happens **once** per mount, never on re-renders.
- Each product view is reported to analytics **once**: on mount and whenever
  `productId` changes, not on unrelated re-renders like **Hide**/**Show**.
- The current product goes to the front of the list (no duplicates, max 5),
  and the list is saved.
- The list shows the other products' names; each has a working
  `Remove <name>` button (and the change is saved).

## Check it

Press **▶ Run tests**, or `npm run check r2-30`.

<details><summary>Hint</summary>

Look at the first `useState`, the line right after the state declarations,
and the `remove` function. The list from the store is frozen.
</details>

<details><summary>Topics to read (official React docs)</summary>

- [`useState`: avoiding recreating the initial state](https://react.dev/reference/react/useState#avoiding-recreating-the-initial-state)
- [Keeping components pure](https://react.dev/learn/keeping-components-pure)
- [Updating arrays in state](https://react.dev/learn/updating-arrays-in-state)
</details>

<details><summary>Full explainer (spoilers)</summary>

**Model review**

**1. `useState(readRecent())`.** *Performance.*

> `// REVIEW: readRecent() runs on every render (the argument is evaluated
> each time, then ignored). Pass the function: useState(readRecent).`

**2. `trackView(productId)` in the render body.** *Bug.*

> `// REVIEW: Analytics fires on every render (each Hide/Show click counts
> as a product view) and rendering should be pure. Move it to
> useEffect(() => trackView(productId), [productId]).`

Analytics double-counting is a classic production bug from render-phase side
effects, and it gets worse under Strict Mode and concurrent rendering, where
React may render without committing.

**3. `recent.splice(index, 1); setRecent([...recent])`.** *Bug.*

> `// REVIEW: splice mutates the current state array (and throws here because
> it's frozen). Use filter: setRecent((prev) => prev.filter((id) => id !== removed)).`

**Looks suspicious, but is fine**

- Saving in an effect on `[recent]`: that's where persistence belongs.
- The "add current product" logic in an effect on `[productId]`: it
  synchronises with a prop change, which is a legitimate effect.
</details>
