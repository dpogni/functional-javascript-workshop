# 27 · Dropdown menu

**Stage:** 8 · Interview classics · **Level:** Intermediate · **Topic:** Document listeners, focus management, ARIA menu pattern · **File:** `DropdownMenu.jsx` · ★ Interview problem

**Builds on:** refs and focus (9), effect cleanup (11), segmented control (20). **Set A twin:** #27 Modal dialog.  
**New here:** an **outside-click** listener on the document, moving focus into a popup and back, and the ARIA menu keyboard pattern.

The "⋯" actions menu on every row of every dashboard. The interesting parts
are everything except the list itself.

## Your task

`export default function DropdownMenu({ label, items, onSelect })`
(`items`: strings)

- A trigger `<button>` showing `label`, with `aria-haspopup="menu"` and
  `aria-expanded`.
- Clicking it opens a `role="menu"` containing one `role="menuitem"` button per
  item, and **focuses the first item**. Clicking it again closes the menu.
- In the menu: **ArrowDown/ArrowUp** move focus (wrapping), **Home/End** to
  first/last.
- **Escape** closes the menu and returns focus to the trigger.
- Choosing an item (click or Enter) calls `onSelect(item)`, closes the menu
  and returns focus to the trigger.
- Pressing the mouse **anywhere outside** the trigger and menu closes it
  (focus isn't moved in that case).
- While closed, nothing listens on the document.

## Check it

Press **▶ Run tests**, or `npm run check r2-27`.

<details><summary>Hint</summary>

```jsx
useEffect(() => {
  if (!open) return;
  itemRefs.current[0]?.focus();
  const onPointerDown = (e) => {
    if (!rootRef.current.contains(e.target)) setOpen(false);
  };
  document.addEventListener('mousedown', onPointerDown);
  return () => document.removeEventListener('mousedown', onPointerDown);
}, [open]);
```
Wrap trigger and menu in one element with `rootRef`, so "outside" is one check.
</details>

<details><summary>Topics to read (official React docs)</summary>

- [Synchronizing with effects](https://react.dev/learn/synchronizing-with-effects)
- [Manipulating the DOM with refs](https://react.dev/learn/manipulating-the-dom-with-refs)
- [ARIA menu button pattern (WAI)](https://www.w3.org/WAI/ARIA/apg/patterns/menu-button/)
</details>

<details><summary>Full explainer (spoilers)</summary>

**Outside clicks: listen on `mousedown`, check `contains`**

A document listener sees every press. `rootRef.current.contains(e.target)`
separates "inside the widget" (handled by React handlers) from "outside"
(close). `mousedown` rather than `click` closes the menu before the outside
element reacts, which feels snappier and avoids a menu lingering over a
newly opened one.

**Register only while open**

The effect depends on `open` and returns early when closed: no listener runs
for the 99% of the time the menu is shut, and cleanup removes it on close
and on unmount (the modal exercise's lesson).

**Focus in, focus back**

Opening moves focus to the first item (in the effect, since the items only
exist after the render). Escape and selection return it to the trigger, so
keyboard users don't get lost. Outside clicks don't move focus: the user is
pointing somewhere else on purpose.
</details>
