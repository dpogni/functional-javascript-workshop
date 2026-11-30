# 40 · Tailwind states: account settings

**Stage:** 10 · Tailwind CSS · **Level:** Intermediate · **Topic:** Hover, focus, disabled, ARIA, `group` & `peer` · **File:** `AccountSettings.jsx`

**Builds on:** utilities (37), breakpoint prefixes (39). State variants work the same way.  
**New here:** state variants (`hover:`, `focus-visible:`, `disabled:`, ...),
styling from ARIA attributes, and styling an element based on a **parent's**
state (`group-*`) or a **sibling's** state (`peer-*`).

## Coming from SCSS / styled-components

| SCSS | Tailwind |
| --- | --- |
| `&:hover { background: $indigo-700 }` | `hover:bg-indigo-700` |
| `&:focus-visible { box-shadow: 0 0 0 2px … }` | `focus-visible:ring-2 focus-visible:ring-indigo-500` |
| `&:disabled { opacity: .5 }` | `disabled:opacity-50` |
| `&:not(:disabled):hover { … }` | `enabled:hover:…` |
| `&[aria-invalid="true"] { border-color: red }` | `aria-invalid:border-red-500` |
| `.card:hover .title { text-decoration: underline }` | `group` on the card, `group-hover:underline` on the title |
| `input:invalid + .error { display: block }` | `peer` on the input, `peer-invalid:block` on the error |
| `${Card}:hover & { … }` (styled-components) | `group-hover:…` |

Variants stack: `md:hover:bg-indigo-700`, `dark:focus-visible:ring-indigo-400`.

## Your task

The behaviour is done: the parent passes `emailInvalid` and `saving`. Style
every state to match the description (and the **Target** tab).

**Email input**
- Full width (`display: block`), **1px** `slate-300` border, **6px** corners,
  **8px** top/bottom and **12px** left/right padding
- **Focused:** `indigo-500` border and a **2px** `indigo-200` ring (remove the
  browser's default outline)
- **Invalid** (`aria-invalid="true"`): `red-500` border

**Error message**
- `red-600` text
- **Always rendered** (it's the input's `aria-describedby` target), but only
  **displayed** while the input is invalid. Do this with CSS, not with a React
  condition: the message comes right after the input, so it can react to the
  input's state.

**Save button**
- `indigo-600` background, white text
- Hover: `indigo-700`. Pressed (active): `indigo-800`
- **Keyboard focus** only (`focus-visible`, not mouse clicks): a **2px**
  `indigo-500` ring with a **2px** gap (offset) between the button and the ring
- **Disabled** (while saving): half opacity, `not-allowed` cursor, and hovering
  must **not** darken it

**Billing card** (the link)
- When the **card** is hovered: its title gets underlined, and the arrow slides
  **4px** to the right with a transition (the arrow must be `inline-block`,
  since transforms don't apply to inline elements)

## Check it

Press **▶ Run tests**, or `npm run check 40`. (The grader simulates hover and
focus, because a script can't move a real mouse.)

<details><summary>Hint</summary>

- Input: `focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 focus:outline-none aria-invalid:border-red-500`
- Error: add `peer` to the input, then `hidden peer-aria-invalid:block` on the message.
- Button: `enabled:hover:bg-indigo-700 enabled:active:bg-indigo-800`, and
  `focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2`.
- Card: `group` on the `<a>`, `group-hover:underline` on the title,
  `inline-block transition-transform group-hover:translate-x-1` on the arrow.
</details>

<details><summary>Topics to read (official Tailwind docs)</summary>

- [Hover, focus, and other states](https://tailwindcss.com/docs/hover-focus-and-other-states)
- [Styling based on parent state (`group`)](https://tailwindcss.com/docs/hover-focus-and-other-states#styling-based-on-parent-state)
- [Styling based on sibling state (`peer`)](https://tailwindcss.com/docs/hover-focus-and-other-states#styling-based-on-sibling-state)
- [ARIA states](https://tailwindcss.com/docs/hover-focus-and-other-states#aria-states)
- [Box shadow: rings](https://tailwindcss.com/docs/box-shadow#adding-a-ring)
- [Transition property](https://tailwindcss.com/docs/transition-property)
</details>

<details><summary>Full explainer (spoilers)</summary>

**One solution**

```jsx
<input className="peer block w-full rounded-md border border-slate-300 px-3 py-2
  focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 focus:outline-none
  aria-invalid:border-red-500" ... />
<p className="hidden text-sm text-red-600 peer-aria-invalid:block">Enter a valid email address.</p>

<button className="rounded-md bg-indigo-600 px-4 py-2 font-medium text-white
  enabled:hover:bg-indigo-700 enabled:active:bg-indigo-800
  focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 focus-visible:outline-none
  disabled:cursor-not-allowed disabled:opacity-50">Save changes</button>

<a className="group block rounded-lg border border-slate-200 p-4">
  <h3 className="font-semibold group-hover:underline">Billing</h3>
  <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
</a>
```

**`focus` vs `focus-visible`**

`focus:` applies however focus arrived, including a mouse click. `focus-visible:`
applies only when the browser thinks a focus indicator is helpful (keyboard
navigation). Use `focus-visible:` for buttons and links, so mouse users don't
see rings after clicking. Text inputs are the exception: the browser treats
them as always focus-visible, so `focus:` and `focus-visible:` behave the same
there. **Never remove the outline without replacing it** (`outline-none` plus a
ring): keyboard users need to see where they are.

**`enabled:hover:`**

`hover:` still fires on a disabled button, so a disabled button that darkens on
hover looks clickable. `enabled:hover:...` (or `not-disabled:hover:...`) only
applies to buttons that work.

**ARIA and data attributes as styling hooks**

`aria-invalid:`, `aria-expanded:`, `aria-selected:` and `data-[state=open]:`
let one attribute drive both accessibility and styling, so they can't disagree.
Headless UI libraries (Radix, Headless UI, React Aria) expose state through
`data-*` attributes for exactly this.

**`group` and `peer`**

- `group` marks an ancestor; `group-hover:` (and `group-focus:` etc.) on any
  descendant reacts to it. If groups are nested, name them: `group/card` and
  `group-hover/card:underline`.
- `peer` marks a sibling; `peer-*:` only works on elements **after** the peer
  (it's the CSS `~` combinator). That's why the error message comes after the
  input.

**Why CSS instead of `{emailInvalid && <p>…</p>}`**

Both are valid in React. Here the message is the input's `aria-describedby`
target, so it should exist even when hidden, and toggling display keeps the DOM
stable. Choose by need: conditional rendering when the content shouldn't exist,
variants when it's purely visual.

**Rings and offsets**

`ring-*` is a `box-shadow`, so it doesn't change layout (unlike a border).
`ring-offset-2` draws a 2px gap in the offset color (white by default) between
element and ring. On colored backgrounds set it, e.g. `ring-offset-slate-900`.
</details>
