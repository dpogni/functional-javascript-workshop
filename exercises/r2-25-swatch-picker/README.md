# 25 · Color swatch picker

**Stage:** 8 · Interview classics · **Level:** Beginner · **Topic:** Hover preview vs committed selection · **File:** `SwatchPicker.jsx` · ★ Interview problem

**Builds on:** state (1), derived values (2). **Set A twin:** #25 Star rating.  
**New here:** the same "preview vs commit" split as the star rating, on a picker where the label describes whichever is active.

Product pages let you pick a colour; hovering a swatch shows its name before
you commit.

## Your task

`export default function SwatchPicker({ colors, initial = null, onChange })`
(`colors`: `{ name, hex }[]`)

- A `role="radiogroup"` with `aria-label="Color"`, containing one
  `<button role="radio">` per colour: `aria-label` = the colour name,
  `aria-checked` for the selected one, background = its `hex`.
- Clicking a colour selects it and calls `onChange(name)`. Clicking the
  selected colour again **deselects** it (`onChange(null)`).
- `data-testid="color-label"` shows:
  - `Hover: <name>` while the pointer is over a swatch (preview; no change)
  - otherwise `Selected: <name>`, or `Pick a color` when nothing is selected
- Works from the keyboard (they're buttons).

## Check it

Press **▶ Run tests**, or `npm run check r2-25`.

<details><summary>Hint</summary>

Two pieces of state, `selected` and `hovered` (`null` when not hovering). The
label is derived: ``hovered ? `Hover: ${hovered}` : selected ? … : 'Pick a color'``.
`onMouseLeave` on the group clears the hover.
</details>

<details><summary>Topics to read (official React docs)</summary>

- [Responding to events](https://react.dev/learn/responding-to-events)
- [Choosing the state structure](https://react.dev/learn/choosing-the-state-structure)
- [ARIA radio group pattern (WAI)](https://www.w3.org/WAI/ARIA/apg/patterns/radio/)
</details>

<details><summary>Full explainer (spoilers)</summary>

**Preview and commit are separate state**

As with stars: `selected` is the value, `hovered` is temporary UI. The label
shows whichever is "louder" right now. One combined variable would lose the
selection the moment you hover.

**Toggle-off as a design choice**

Clicking the selected swatch to clear it is common for optional choices.
Make sure `onChange(null)` happens too: the parent must learn about clears,
not just selections.

**Colour isn't enough**

The `aria-label` gives each swatch a name for screen readers, and the
visible label tells sighted users which colour they're on, so you don't rely
on colour perception alone.
</details>
