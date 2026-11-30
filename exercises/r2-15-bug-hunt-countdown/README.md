# 15 · Bug hunt: countdown stuck at 9

**Stage:** 5 · Timers · **Level:** Beginner · **Topic:** Stale closures in intervals · **File:** `Countdown.jsx` · ★ Interview problem

**Builds on:** timers (14). **Set A twin:** #15 Bug hunt: auto-counter stuck at 1.  
**New here:** the stale-closure bug counting **down**, plus stopping cleanly at zero.

`Countdown.jsx` should count down once per `interval` from `from` to 0. It
goes to **9** and stays there, and there are more bugs behind that one. Fix
them without rewriting from scratch, and leave a one-line comment on each fix.

## Your task

`export default function Countdown({ from = 10, interval = 1000 })`

- `data-testid="remaining"` shows the number left, starting at `from`.
- It goes down by 1 every `interval` ms: 10, 9, 8, ...
- At **0** it shows `Done!` (in place of the number) and **stops**: no timer
  left running.
- The button reads **Pause** while running and **Resume** while paused; pausing
  leaves no timer running, and resuming continues from where it stopped.
- Never more than one timer; unmounting leaves none.

## Check it

Press **▶ Run tests**, or `npm run check r2-15`.

<details><summary>Hint</summary>

Three bugs, like Set A's: the stale `remaining` in the interval (use the
updater form), no cleanup, and an empty dependency array (it reads `running`
and `interval`). Then make the effect not start at all when `remaining` is 0.
</details>

<details><summary>Topics to read (official React docs)</summary>

- [State as a snapshot](https://react.dev/learn/state-as-a-snapshot)
- [Removing effect dependencies](https://react.dev/learn/removing-effect-dependencies)
- [Lifecycle of reactive effects](https://react.dev/learn/lifecycle-of-reactive-effects)
</details>

<details><summary>Full explainer (spoilers)</summary>

**The bugs**

1. `setRemaining(remaining - 1)` inside an interval created on the first
   render: `remaining` is always `from`, so it shows `from - 1` forever. Use
   `setRemaining((r) => r - 1)`.
2. No `clearInterval`: pausing, unmounting and re-running all leak intervals.
3. Dependencies `[]` while the effect reads `running` and `interval`: pausing
   never stops anything.

**Stopping at zero**

The tidy way: include "is there anything left?" in the effect's condition, so
it doesn't start when `remaining === 0`:
`if (!running || remaining === 0) return;` and depend on `remaining === 0`
(a boolean that only changes once). Depending on `remaining` itself would also
work, but restarts the interval every tick, turning it into a chain of
timeouts that drifts.

The updater can also clamp: `setRemaining((r) => Math.max(0, r - 1))`.
</details>
