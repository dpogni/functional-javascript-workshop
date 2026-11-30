# 14 · setTimeout with cleanup: copy button

**Stage:** 5 · Timers · **Level:** Warm-up · **Topic:** Temporary UI state driven by a timer · **File:** `CopyButton.jsx`

**Builds on:** effect cleanup (11). **Set A twin:** #14 setTimeout with cleanup: "Saved!" flash.  
**New here:** a button whose own label changes for a while after a click, restarting on every click, and never leaving a timer behind.

The "Copy" button next to code snippets and API keys: it says **Copied!**
briefly, then goes back.

## Your task

`export default function CopyButton({ text, copy, duration = 1500 })`

- A button reading **Copy**. Clicking it calls `copy(text)` and changes the
  label to **Copied!**.
- The label returns to **Copy** `duration` ms after the **most recent** click
  (clicking again restarts the countdown).
- At most **one** pending timer; unmounting leaves **zero**.
- If `copy` isn't given, use `navigator.clipboard?.writeText(text)`.

## Check it

Press **▶ Run tests**, or `npm run check r2-14`.

<details><summary>Hint</summary>

Same as Set A: a click counter in state (`0` = not copied), and an effect on
it that starts `setTimeout(() => setCopies(0), duration)` and returns the
`clearTimeout`.
</details>

<details><summary>Topics to read (official React docs)</summary>

- [Synchronizing with effects](https://react.dev/learn/synchronizing-with-effects)
- [`useEffect` reference](https://react.dev/reference/react/useEffect)
- [Clipboard API (MDN)](https://developer.mozilla.org/en-US/docs/Web/API/Clipboard_API)
</details>

<details><summary>Full explainer (spoilers)</summary>

**Same lifecycle as Set A's "Saved!"**

Changing state on each click (a counter, not a boolean) makes the effect
re-run, and React's cleanup clears the old timer before the new one starts:
restart for free, never two timers.

**Side effects in the handler, timers in the effect**

Calling `copy(text)` belongs in the click handler: it's a direct response to
the user. The timer belongs in the effect, because it must be cleaned up with
the component.

**Real clipboards are async**

`navigator.clipboard.writeText` returns a Promise and can fail (permissions,
insecure context). A production version would show **Copied!** only after it
resolves, and an error state if it rejects.
</details>
