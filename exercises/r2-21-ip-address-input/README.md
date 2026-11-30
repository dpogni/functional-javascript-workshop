# 21 · Segmented IP address input

**Stage:** 6 · Keyboard & focus · **Level:** Advanced · **Topic:** Multi-field input: auto-advance, backspace, paste · **File:** `IpInput.jsx` · ★ Interview problem

**Builds on:** keyboard events (19), arrays of refs (20). **Set A twin:** #21 OTP input.  
**New here:** a multi-field input where each field holds **several** characters, advances on length *or* on a separator key, and validates a range.

Network settings screens split an IPv4 address into four boxes. It's the OTP
problem with more rules.

## Your task

`export default function IpInput({ onComplete })`

**Markup**: four text inputs, `aria-label="Octet 1 of 4"` … `"Octet 4 of 4"`.

**Typing**
- Only digits are accepted, up to **3** per box. A box's value may not exceed
  **255**; a digit that would make it larger is ignored.
- After the **third** digit, focus moves to the next box.
- Typing **`.`** moves to the next box (if the current one isn't empty).
  The dot itself is never inserted.

**Keyboard**
- **Backspace** in an **empty** box moves focus to the previous box (and
  deletes its last digit).
- **ArrowLeft** at the start of a box / **ArrowRight** at its end move to the
  previous / next box.

**Paste**: pasting `192.168.0.1` into any box fills all four boxes (from the
first). Pasted text that isn't a valid address is ignored.

**Completion**: whenever all four boxes hold a number, call
`onComplete('192.168.0.1')` (no leading zeros: `010` → `10`).

## Check it

Press **▶ Run tests**, or `npm run check r2-21`.

<details><summary>Hint</summary>

State: `const [octets, setOctets] = useState(['', '', '', ''])`. In
`onChange`, strip non-digits and reject the change if it's longer than 3 or
over 255. Handle `.`, Backspace and arrows in `onKeyDown`, paste in `onPaste`
(`e.preventDefault()`, then validate with a regex).
For "at the start/end of a box", read `e.currentTarget.selectionStart`.
</details>

<details><summary>Topics to read (official React docs)</summary>

- [Manipulating the DOM with refs](https://react.dev/learn/manipulating-the-dom-with-refs)
- [Responding to events](https://react.dev/learn/responding-to-events)
- [ClipboardEvent (MDN)](https://developer.mozilla.org/en-US/docs/Web/API/ClipboardEvent)
</details>

<details><summary>Full explainer (spoilers)</summary>

**Validate in `onChange`, navigate in `onKeyDown`**

`onChange` sees the *result* of typing, which is the right place to reject a
value that's too long or over 255 (simply don't update state). `onKeyDown`
sees the *key*, which is the right place for `.`, Backspace-on-empty and
arrows, where there may be no change event at all.

**Caret-aware arrows**

Inside a multi-character box, ArrowLeft should move the caret, not jump boxes,
until the caret is at position 0. `selectionStart` tells you where it is.
Small details like this separate a solid answer from a sloppy one.

**Normalising the output**

`Number('010')` is `10`, so `octets.map(Number).join('.')` both validates and
normalises. Emitting `'010'` would be a different string for the same address.

**Paste**

Prevent the default so the browser doesn't insert `192.168.0.1` into one box,
validate the whole string (`/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/` plus the 255
check), then fill all four. Invalid pastes are ignored rather than half-applied.
</details>
