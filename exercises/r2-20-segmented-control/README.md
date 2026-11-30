# 20 · Refs to many elements: segmented control

**Stage:** 6 · Keyboard & focus · **Level:** Intermediate · **Topic:** Radio group with roving tabindex, Home/End · **File:** `SegmentedControl.jsx`

**Builds on:** an array of refs (Set A 20), keyboard events (19). **Set A twin:** #20 Refs to many elements: keyboard-navigable tabs.  
**New here:** the ARIA **radio group** keyboard pattern (arrows in both axes, Home/End, wrap-around) and a component that works both **controlled and uncontrolled**.

A segmented control (**Day | Week | Month**) is a radio group that looks like
buttons. Keyboard users expect arrow keys to move *and* select.

## Your task

`export default function SegmentedControl({ label, options, value, onChange })`
(`options`: an array of strings)

- A container with `role="radiogroup"` and `aria-label={label}`, containing
  one `<button role="radio">` per option with `aria-checked`.
- **Uncontrolled** when `value` is undefined: starts on the first option and
  keeps its own selection. **Controlled** when `value` is given: shows that
  value, and only changes when the parent passes a new one.
- Clicking an option selects it and calls `onChange(option)`.
- Roving tabindex: the selected radio has `tabIndex={0}`, others `-1`.
- With focus on a radio: **ArrowRight/ArrowDown** select and focus the next one,
  **ArrowLeft/ArrowUp** the previous one (both wrap around), **Home**/**End**
  the first/last. Each of these calls `onChange`.

## Check it

Press **▶ Run tests**, or `npm run check r2-20`.

<details><summary>Hint</summary>

```jsx
const [internal, setInternal] = useState(options[0]);
const selected = value !== undefined ? value : internal;
const choose = (option, index) => {
  if (value === undefined) setInternal(option);
  onChange?.(option);
  refs.current[index]?.focus();
};
```
</details>

<details><summary>Topics to read (official React docs)</summary>

- [Manipulating the DOM with refs (list of refs)](https://react.dev/learn/manipulating-the-dom-with-refs#how-to-manage-a-list-of-refs-using-a-ref-callback)
- [Controlled and uncontrolled components](https://react.dev/learn/sharing-state-between-components#controlled-and-uncontrolled-components)
- [ARIA radio group pattern (WAI)](https://www.w3.org/WAI/ARIA/apg/patterns/radio/)
</details>

<details><summary>Full explainer (spoilers)</summary>

**Controlled *or* uncontrolled**

`value !== undefined` decides who owns the state. Native inputs work the same
way (`value` vs `defaultValue`). In controlled mode the component never
updates its own copy; it reports via `onChange` and waits for the parent. In
uncontrolled mode it manages state itself and still reports. Supporting both
is standard for design-system components.

**Radio groups vs tabs**

Tabs often separate focus from activation ("manual activation"); radio groups
always select on arrow. Both use roving tabindex so the group is a single
Tab stop. Home/End are expected by screen-reader users.

**Focus after selecting**

The arrow handler focuses the target immediately (`refs.current[i].focus()`),
since the buttons already exist. No effect is needed, unlike exercise 9.
</details>
