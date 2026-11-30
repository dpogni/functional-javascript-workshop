# 4 · Lifting state up: plan picker

**Stage:** 1 · State & props · **Level:** Warm-up · **Topic:** Controlled children & single selection · **File:** `PlanPicker.jsx`

**Builds on:** state (1–3). **Set A twin:** #4 Lifting state up: accordion.  
**New here:** a parent owning "which one is selected" for a group of controlled children, with **radio** semantics (one is always picked once chosen) instead of the accordion's toggle.

Pricing pages often show plans as big selectable cards. Exactly one can be
selected, so the selection belongs to the parent.

## Your task

`PlanPicker.jsx` has two exports.

**`export function PlanOption({ name, price, selected, onSelect })`**
- A `<button>` with `role="radio"` and `aria-checked` matching `selected`,
  showing the name and `$<price>/mo`.
- Clicking it calls `onSelect()`. It has **no state of its own**.

**`export default function PlanPicker({ plans, onChange })`**
(plans: `{ id, name, price }[]`)
- A container with `role="radiogroup"` and `aria-label="Plans"`, holding one
  `PlanOption` per plan. None selected at first.
- Clicking an option selects it (deselecting any other). Clicking the selected
  option **keeps** it selected (radio behaviour, not a toggle).
- `onChange(plan)` is called with the plan object when the selection
  **changes** (not when clicking the already-selected one).
- `data-testid="summary"` shows `Selected: <name>` or `No plan selected`.

## Check it

Press **▶ Run tests**, or `npm run check r2-4`.

<details><summary>Hint</summary>

The parent stores `selectedId`. Each option gets `selected={plan.id === selectedId}`
and an `onSelect` that sets the id (and calls `onChange` if it changed).
The selected plan's name is derived: `plans.find((p) => p.id === selectedId)`.
</details>

<details><summary>Topics to read (official React docs)</summary>

- [Sharing state between components](https://react.dev/learn/sharing-state-between-components)
- [Controlled and uncontrolled components](https://react.dev/learn/sharing-state-between-components#controlled-and-uncontrolled-components)
- [ARIA radio group pattern (WAI)](https://www.w3.org/WAI/ARIA/apg/patterns/radio/)
</details>

<details><summary>Full explainer (spoilers)</summary>

**Same structure as the accordion, different rule**

The parent holds one id; children are controlled. The only change from Set A
is the click rule: an accordion toggles (`id === open ? null : id`), a radio
group always selects (`setSelectedId(id)`).

**Fire `onChange` from the event, and only on change**

Calling `onChange` in the click handler (comparing against the current
selection) means it runs once per real change. Watching `selectedId` in an
effect would also run on mount and needs `onChange` as a dependency.

**Derive the summary**

Store the id, not the plan object: if the parent passes a new `plans` array
(say, prices updated), `find` picks up the fresh object. A stored copy
would show stale data.
</details>
