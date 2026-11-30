# 18 · useTimeout with reset and clear

**Stage:** 5 · Timers · **Level:** Intermediate · **Topic:** Declarative timeout, latest-callback ref, imperative controls · **File:** `useTimeout.js` · ★ Interview problem

**Builds on:** useHasChanged (12), the countdown (15). **Set A twin:** #18 useInterval with pause.  
**New here:** a declarative timer hook that also returns **imperative controls** (`reset`, `clear`), so callers can restart or cancel it from event handlers.

"Hide the toast after 5 s, unless the user hovers it" or "log out after 15
minutes of inactivity, reset on every click" both need a timeout that can be
restarted and cancelled.

## Your task

`export default function useTimeout(callback, delay)` returns `{ reset, clear }`.

- Calls `callback` **once**, `delay` ms after mount. `delay === null` means
  no timer at all.
- Always calls the **latest** `callback`, without restarting the timer when
  the callback changes.
- Changing `delay` restarts the timer with the new delay.
- `reset()` restarts the countdown from now (also after it has fired);
  `clear()` cancels it.
- `reset` and `clear` keep the same identity across renders.
- At most one pending timer; unmounting leaves none.

## Check it

Press **▶ Run tests**, or `npm run check r2-18`.

<details><summary>Hint</summary>

Latest callback in a ref (exactly as in Set A's `useInterval`). Keep the
timer id in another ref, so `reset`/`clear` (stable `useCallback`s that read
`delay` from a ref too) can cancel it. The effect on `[delay]` calls `reset()`
and returns `clear`.
</details>

<details><summary>Topics to read (official React docs)</summary>

- [Separating events from effects](https://react.dev/learn/separating-events-from-effects)
- [Referencing values with refs](https://react.dev/learn/referencing-values-with-refs)
- [Reusing logic with custom hooks](https://react.dev/learn/reusing-logic-with-custom-hooks)
</details>

<details><summary>Full explainer (spoilers)</summary>

**One solution**

```js
const savedCallback = useRef(callback);
useLayoutEffect(() => { savedCallback.current = callback; });
const delayRef = useRef(delay);
delayRef.current = delay;          // or update it in the layout effect too
const timer = useRef(null);

const clear = useCallback(() => { clearTimeout(timer.current); timer.current = null; }, []);
const reset = useCallback(() => {
  clear();
  if (delayRef.current !== null) {
    timer.current = setTimeout(() => { timer.current = null; savedCallback.current(); }, delayRef.current);
  }
}, [clear]);

useEffect(() => { reset(); return clear; }, [delay, reset, clear]);
```

**Declarative and imperative together**

The effect handles the declarative part ("a timeout of `delay` exists while
mounted"). `reset`/`clear` are the imperative escape hatch for event handlers.
Because they read `delay` and the callback from refs, they never need to
change identity, so callers can put them in effect dependencies or pass them
to memoized children safely.

**Where it fits**

Toasts (pause on hover → `clear`, resume → `reset`), idle logout (every
activity → `reset`), "undo" windows.
</details>
