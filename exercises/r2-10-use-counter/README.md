# 10 · Custom hook: useCounter

**Stage:** 3 · Refs, effects & custom hooks · **Level:** Warm-up · **Topic:** Hook options, stable actions, clamping · **File:** `useCounter.js`

**Builds on:** functional updates (1), `useCallback` (7). **Set A twin:** #10 Your first custom hook: useToggle.  
**New here:** a custom hook that takes an **options object**, exposes several stable actions, and enforces bounds in every one of them.

Steppers, pagination, carousels and rating inputs all need "a number with
bounds". Package it once.

## Your task

`export default function useCounter({ initial = 0, min = -Infinity, max = Infinity, step = 1 } = {})`

Returns `{ count, increment, decrement, reset, set }`:
- `increment()` / `decrement()` move by `step`, staying within `min`…`max`.
- `set(n)` sets `n`, clamped into range.
- `reset()` returns to `initial`.
- Several calls in one batch all count (functional updates).
- All four functions keep the **same identity** across renders.
- Calling `useCounter()` with no argument works.

## Check it

Press **▶ Run tests**, or `npm run check r2-10`.

<details><summary>Hint</summary>

```js
const clamp = (n) => Math.min(max, Math.max(min, n));
const increment = useCallback(() => setCount((c) => clamp(c + step)), [step, min, max]);
```
The functions depend on `step`/`min`/`max`, so list them. They stay stable
as long as those options don't change.
</details>

<details><summary>Topics to read (official React docs)</summary>

- [Reusing logic with custom hooks](https://react.dev/learn/reusing-logic-with-custom-hooks)
- [`useCallback` reference](https://react.dev/reference/react/useCallback)
- [Queueing a series of state updates](https://react.dev/learn/queueing-a-series-of-state-updates)
</details>

<details><summary>Full explainer (spoilers)</summary>

**Options objects**

`useCounter({ min: 1, max: 10 })` reads better than `useCounter(0, 1, 10, 1)`
and lets callers skip what they don't need. The `= {}` default makes
`useCounter()` work.

**Honest dependencies**

Unlike `useToggle`, these callbacks read props (`step`, `min`, `max`), so
their dependency lists aren't empty. They're still stable across renders
where the options are unchanged, which is what callers need. One catch: if a
caller passes `useCounter({ min: 0 })` inline, `min` is a number, so the
comparison works. Problems only start with object or function options, which
is why primitives make the best hook options.

**Clamp in one place**

A shared `clamp` used by every action guarantees no action can escape the
range, including `set` (programmatic) and batched updates.
</details>
