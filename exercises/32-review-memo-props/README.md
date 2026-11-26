# 32 · Code review: product grid

**Stage:** 9 · Code review · **Level:** Intermediate · **Topic:** `memo` defeated by unstable props · **File:** `ProductGrid.jsx` · ★ Interview problem

**Builds on:** `memo` + `useCallback` (07), memoized lists (13), `useMemo` (06).  
**New here:** seeing, from the JSX alone, which props are re-created on every
render, and which of those quietly switch `memo` off.

## The pull request

> **PR #541 · Product grid: memoize cards so adding to cart is fast**
>
> Adding to cart was slow on big catalogues because every card re-rendered.
> This wraps `ProductCard` in `React.memo`, so cards should now skip rendering
> when the cart changes.

## Your task

`ProductGrid.jsx` is the code under review. The PR's goal is good, but the
change doesn't achieve it: `memo` is there and does nothing. Find the **4
problems** (one of them is a bug, not just performance).

1. **Review first.** Read the code without running it. Above each problem, add
   `// REVIEW: <what's wrong>. <Why it matters>. <What to do instead>.`
2. **Then fix it.** Keep the `trackRender(product.id)` call: the grader uses it.
   Compare your comments with the model review in the Full explainer.

## What the PR promises (checked by the grader)

- Each product shows its name, its price formatted in `currency`
  (`$3.50`, or `€3.50` with `currency="EUR"`), and an `Add <name>` button.
- `Cart: N` counts every click, including quick clicks React batches together.
- Adding to the cart re-renders **zero** cards. Re-rendering the grid with the
  same props re-renders zero cards.
- Changing `currency` re-formats every price.

## Check it

```bash
npm run check 32
```

<details><summary>Hint</summary>

`memo` compares each prop with `Object.is`. Go through the five props passed to
`ProductCard` one by one and ask: *is this the same value as last render?* An
object literal, an array literal or an arrow function written in JSX is new
every time. When you make `addToCart` stable, check what it reads.
</details>

<details><summary>Topics to read (official React docs)</summary>

- [`memo` reference (see "Minimizing props changes")](https://react.dev/reference/react/memo#minimizing-props-changes)
- [`useCallback` reference](https://react.dev/reference/react/useCallback)
- [`useMemo` reference](https://react.dev/reference/react/useMemo)
- [Queueing a series of state updates](https://react.dev/learn/queueing-a-series-of-state-updates)
</details>

<details><summary>Full explainer (spoilers)</summary>

**Model review**

**1. `style={{ ... }}` and `labels={{ add: 'Add' }}` are new objects every render.** *Performance.*

> `// REVIEW: These object literals are re-created on each render, so memo sees
> a changed prop and re-renders every card. They never change: move them to
> module-level constants (const CARD_STYLE = {...}).`

**2. `formatPrice={(n) => formatter.format(n)}` is a new function every render.** *Performance.*

> `// REVIEW: A new arrow function each render defeats memo, and the formatter
> is rebuilt on every render too. Build both once per currency with
> useMemo(..., [currency]).`

`currency` must be a dependency. With `[]`, the cards would keep showing
dollars after the currency changes, and memo would correctly skip them,
because nothing *they* receive changed. Over-memoizing turns a performance
problem into a bug.

**3. `addToCart` is a new function every render.** *Performance.*

> `// REVIEW: Recreated each render, so memo re-renders every card when the cart
> changes, which is exactly what the PR set out to avoid. Wrap it in useCallback.`

**4. `setCart([...cart, id])` reads `cart` from the render's closure.** *Bug.*

> `// REVIEW: Two clicks in one batch both read the same cart and the second
> overwrites the first (one item instead of two). Once this is wrapped in
> useCallback with [], it would also keep reading the very first cart forever.
> Use the updater form: setCart(prev => [...prev, id]).`

This one matters because the obvious fix for #3, `useCallback(..., [])`,
*introduces* a stale closure if you keep `cart` inside. The updater form lets the
dependency list be honestly empty.

**The takeaway**

`memo` on a child is only as good as the least stable prop you pass it. In a
review, read the JSX of every memoized component's call site and check each prop:

| prop written as | stable? | fix |
| --- | --- | --- |
| `{...}`, `[...]` literal that never changes | no | module constant |
| literal built from props/state | no | `useMemo(..., deps)` |
| `() => ...` in JSX, or a function declared in the body | no | `useCallback(..., deps)` |
| state value, prop passed through, primitive | yes | – |

**Looks suspicious, but is fine**

- `onClick={() => onAdd(product.id)}` *inside* the card: it's a new function
  each time the card renders, but it goes to a plain `<button>`, not to a
  memoized component, so nothing is lost.
- `style={{ listStyle: 'none' }}` on the `<ul>`: again a DOM element, not a
  memoized component.

**Worth saying in an interview**

Measure before memoizing (React DevTools Profiler). And the React Compiler,
where a project uses it, inserts this memoization automatically, which makes
hand-written `useMemo`/`useCallback` far less necessary.
</details>
