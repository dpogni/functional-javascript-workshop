# 17 · useThrottle

**Stage:** 5 · Timers · **Level:** Intermediate · **Topic:** Throttling a value: leading + trailing updates · **File:** `useThrottle.js` · ★ Interview problem

**Builds on:** custom hooks (10), timeouts (14). **Set A twin:** #17 useDebounce.  
**New here:** throttling: update **at most once per interval** while a value keeps changing, instead of waiting for it to stop (debounce).

Debounce waits for quiet; throttle keeps a steady rhythm. Use it for values
that change continuously but should update the UI regularly (scroll position,
a live search preview, a resize).

## Your task

`export default function useThrottle(value, interval = 500)`

- Returns `value` immediately on the first render.
- When `value` changes and at least `interval` ms have passed since the last
  update, return the new value **right away** (leading edge).
- When it changes sooner, don't update yet. Instead, schedule **one** update
  for when the interval ends, using the **latest** value at that moment
  (trailing edge). Intermediate values are skipped.
- At most one pending timer; unmounting leaves none.

## Check it

Press **▶ Run tests**, or `npm run check r2-17`.

<details><summary>Hint</summary>

Keep `throttled` in state, and `lastUpdate` (a timestamp) and the last applied
value in refs. In an effect on `[value, interval]`, return early if `value` is
the one already applied (on mount, for example); otherwise:

```js
const wait = interval - (Date.now() - lastUpdate.current);
if (wait <= 0) { lastUpdate.current = Date.now(); setThrottled(value); return; }
const id = setTimeout(() => { lastUpdate.current = Date.now(); setThrottled(value); }, wait);
return () => clearTimeout(id);
```
Each new value cancels the scheduled one, so the trailing update uses the
latest value.
</details>

<details><summary>Topics to read (official React docs)</summary>

- [Synchronizing with effects](https://react.dev/learn/synchronizing-with-effects)
- [Referencing values with refs](https://react.dev/learn/referencing-values-with-refs)
- [Debouncing and throttling explained (CSS-Tricks)](https://css-tricks.com/debouncing-throttling-explained-examples/)
</details>

<details><summary>Full explainer (spoilers)</summary>

**Throttle vs debounce, side by side**

Typing continuously for 2 seconds with a 500 ms setting: debounce updates
**once**, 500 ms after you stop. Throttle updates immediately, then about
every 500 ms while you type, then once more with the final value.

**Why the trailing update must use the latest value**

Each new `value` re-runs the effect; the cleanup cancels the pending timeout
and a new one is scheduled for the *same* end of interval
(`wait` shrinks as time passes). So whatever value is current when the
interval ends is the one that's applied. Skipping the trailing update entirely
would leave the UI showing a stale value after the user stops.

**Timestamps in a ref**

`lastUpdate` must survive renders but never cause one, which is exactly what a
ref is for. (The tests fake `Date.now()` along with the timers.)
</details>
