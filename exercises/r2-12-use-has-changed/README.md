# 12 · useHasChanged: did it change since last render?

**Stage:** 3 · Refs, effects & custom hooks · **Level:** Beginner · **Topic:** Refs as render-to-render memory · **File:** `useHasChanged.js` · ★ Interview problem

**Builds on:** `useRef` (9), effects (11). **Set A twin:** #12 usePrevious.  
**New here:** comparing a value with the one from the **previous render** without causing extra renders, the building block for "animate when the price changes" or "log when the id changes".

A price ticker flashes green or red when a price changes, a form says
"unsaved changes" when a field changes, an effect only cares about one
dependency. All need "is this value different from last render?"

## Your task

`export default function useHasChanged(value)`

- Returns `false` on the first render.
- On every later render, returns `true` if `value` differs from the value on
  the **previous render** (compared with `Object.is`), otherwise `false`.
- Re-rendering with the same value right after a change returns `false` again.
- Causes **no extra renders**.

## Check it

Press **▶ Run tests**, or `npm run check r2-12`.

<details><summary>Hint</summary>

Keep the previous value in a ref; compare during render; update the ref in an
effect. Use a sentinel (a unique object) for "no previous value yet", since
`undefined` could be a real value.
</details>

<details><summary>Topics to read (official React docs)</summary>

- [Referencing values with refs](https://react.dev/learn/referencing-values-with-refs)
- [`useRef` reference](https://react.dev/reference/react/useRef)
- [`Object.is` (MDN)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/is)
</details>

<details><summary>Full explainer (spoilers)</summary>

**One solution**

```js
const NOTHING = Symbol('nothing');
export default function useHasChanged(value) {
  const previous = useRef(NOTHING);
  const changed = previous.current !== NOTHING && !Object.is(previous.current, value);
  useEffect(() => { previous.current = value; });
  return changed;
}
```

**It's `usePrevious` plus a comparison**

Same timing as Set A: the ref still holds the last committed value during
render, and the effect updates it after commit.

**Why a sentinel?**

`useHasChanged(undefined)` on the first render followed by
`useHasChanged(undefined)` is "no change", but initialising the ref to
`undefined` would make the first render look unchanged by accident, and
`useHasChanged(1)` after a real `undefined` look like a first render. A
unique `Symbol` can't collide with any real value.

**`Object.is` vs `===`**

They differ only for `NaN` (`Object.is(NaN, NaN)` is `true`) and `±0`. React
uses `Object.is` for state and dependency comparisons, so matching it avoids
surprises.
</details>
