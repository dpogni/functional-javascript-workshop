# 16 · Self-cycling breathing guide

**Stage:** 5 · Timers · **Level:** Intermediate · **Topic:** A state machine driven by timeouts · **File:** `BreathingGuide.jsx` · ★ Interview problem

**Builds on:** timers (14), the countdown bug hunt (15). **Set A twin:** #16 Self-cycling traffic light.  
**New here:** a timed cycle again, this time with a per-phase countdown shown to the user.

A breathing exercise: **Inhale** 4 s → **Hold** 7 s → **Exhale** 8 s → repeat.

## Your task

`export default function BreathingGuide({ durations = { inhale: 4000, hold: 7000, exhale: 8000 } })`

- `data-testid="phase"` shows `Inhale`, `Hold` or `Exhale`; it starts on Inhale.
- Each phase lasts its own duration, then the next starts; after Exhale
  comes Inhale again, forever.
- `data-testid="seconds"` shows the **whole seconds left** in the current
  phase, counting down each second (e.g. Inhale shows 4, 3, 2, 1, then Hold
  shows 7, ...).
- Never more than **one** pending timer; none after unmount.

## Check it

Press **▶ Run tests**, or `npm run check r2-16`.

<details><summary>Hint</summary>

Keep the phase and the milliseconds left in state. One `setTimeout(…, 1000)`
per second in an effect that depends on the time left: each tick either
subtracts a second or switches phase. (Durations are whole seconds.)
</details>

<details><summary>Topics to read (official React docs)</summary>

- [Synchronizing with effects](https://react.dev/learn/synchronizing-with-effects)
- [Extracting state logic into a reducer](https://react.dev/learn/extracting-state-logic-into-a-reducer)
</details>

<details><summary>Full explainer (spoilers)</summary>

**One timer per second, not one per phase**

The traffic light needed one timeout per phase. Showing a countdown means
the UI changes every second, so the natural unit is a 1 s tick: state is
`{ phase, msLeft }`, and each tick either decrements or advances the phase.
The effect depends on that state, schedules one timeout, and cleans it up:
still at most one timer.

**Why not `setInterval` plus `Date.now()`?**

For a breathing app, small drift doesn't matter. For something like a game
clock, you'd compute the time left from a start timestamp on each tick
instead of decrementing, so a slow tick can't accumulate error.

**A reducer would also fit**

`{ type: 'tick' }` with the phase logic inside a reducer keeps the effect
trivially simple: `setTimeout(() => dispatch({ type: 'tick' }), 1000)`.
</details>
