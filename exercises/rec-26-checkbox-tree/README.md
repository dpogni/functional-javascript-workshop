# 26 · Nested checkboxes with indeterminate parents

**Stage:** 7 · Recursion in React · **Level:** Advanced · **Topic:** Derived state over a tree, recursive updates, `indeterminate` · **File:** `CheckboxTree.jsx` · ★ Interview problem

**Builds on:** recursive components (25), tree search (11).  
**New here:** a tree where every node's state **depends on its
descendants**, and clicking a node changes **all** of them. A favourite
front-end onsite question (think permissions screens, file pickers, filter
panels), because it tests recursion, state design and a DOM detail at once.

```
☐ Food        ← indeterminate: some of its leaves are checked
  ☑ Fruit
    ☑ Apple
    ☑ Banana
  ☐ Vegetables
    ☐ Carrot
☑ Drinks
  ☑ Coffee
```

## Your task

Build `CheckboxTree` in `CheckboxTree.jsx`. Props:

- `options`: an array of nodes `{ id, label, children? }` (a node without
  `children` is a **leaf**)
- `defaultSelected`: an array of initially selected **leaf** ids (default `[]`)
- `onChange` (optional): called after each change with the selected **leaf**
  ids, in tree order (depth-first, as listed)

Render every node, at every depth, as a checkbox whose accessible name is
its label (`<label><input type="checkbox" /> Apple</label>`), with children
in a nested list. Then:

- a **leaf** is checked when it's selected
- a **parent** is checked when **all** the leaves beneath it are selected,
  **indeterminate** (and not checked) when **some** are, and unchecked when
  none are. `indeterminate` is a DOM *property*, not an attribute: set it on
  the element (`input.indeterminate = true`).
- clicking a **leaf** toggles it
- clicking a **parent** selects every leaf beneath it, or, if it was fully
  checked, deselects them all

Keep the heading from the starter.

## Check it

Press **▶ Run tests**, or `npm run check rec-26`.

<details><summary>Hint</summary>

**State design:** store only the **selected leaf ids** (a `Set`). A parent's
checked / indeterminate state is *derived* from its leaves on every render,
so it can never get out of sync.

One recursive helper does most of the work:

```js
const leafIds = (node) => (node.children ? node.children.flatMap(leafIds) : [node.id]);
```

For a node: `const leaves = leafIds(node)`, then `all = leaves.every(id =>
selected.has(id))`, `some = leaves.some(...)`. Clicking adds all of `leaves`
to a copy of the set, or deletes them all if `all` was true.

For `indeterminate`, a ref callback works:
`ref={(el) => { if (el) el.indeterminate = some && !all; }}`.
</details>

<details><summary>Topics to read</summary>

- [Choosing the state structure: avoid redundant state](https://react.dev/learn/choosing-the-state-structure#avoid-redundant-state)
- [Manipulating the DOM with refs](https://react.dev/learn/manipulating-the-dom-with-refs) (ref callbacks)
- [`<input type="checkbox">`: indeterminate state (MDN)](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input/checkbox#indeterminate_state_checkboxes)
</details>

<details><summary>Full explainer (spoilers)</summary>

```jsx
import { useState } from 'react';

const leafIds = (node) => (node.children ? node.children.flatMap(leafIds) : [node.id]);

function Option({ node, selected, onToggle }) {
  const leaves = leafIds(node);
  const all = leaves.every((id) => selected.has(id));
  const some = leaves.some((id) => selected.has(id));
  return (
    <li>
      <label>
        <input
          type="checkbox"
          checked={all}
          ref={(el) => {
            if (el) el.indeterminate = some && !all;
          }}
          onChange={() => onToggle(leaves, !all)}
        />{' '}
        {node.label}
      </label>
      {node.children && (
        <ul>
          {node.children.map((child) => (
            <Option key={child.id} node={child} selected={selected} onToggle={onToggle} />
          ))}
        </ul>
      )}
    </li>
  );
}

export default function CheckboxTree({ options, defaultSelected = [], onChange }) {
  const [selected, setSelected] = useState(() => new Set(defaultSelected));

  const toggle = (ids, select) => {
    const next = new Set(selected);
    for (const id of ids) {
      if (select) next.add(id);
      else next.delete(id);
    }
    setSelected(next);
    onChange?.(options.flatMap(leafIds).filter((id) => next.has(id)));
  };

  return (
    <ul>
      {options.map((node) => (
        <Option key={node.id} node={node} selected={selected} onToggle={toggle} />
      ))}
    </ul>
  );
}
```

**Store the minimum, derive the rest.** The tempting design keeps a
`checked` flag on every node and tries to propagate changes up (to
ancestors) and down (to descendants). That's two recursive updates that must
agree, and it's where most candidates' bugs live. Storing only leaves makes
the parents' states a pure function of the data: one recursion
(`leafIds`), no syncing.

**Clicking a parent is "set all my leaves".** A leaf is just a parent with
one leaf (itself), so leaves and parents share one handler: `onToggle(leaves,
!all)`. Indeterminate and unchecked parents both select everything, which
is how native file pickers and Gmail behave.

**`indeterminate` lives outside React's props.** There's no HTML attribute
for it, so `<input indeterminate>` does nothing; it must be set on the DOM
node. A ref callback runs after each render with the element, which keeps it
in sync (an effect would also work). Browsers then expose it to assistive
tech as "mixed". (Clicking an indeterminate box clears the property and
toggles `checked` natively; since React re-renders with the derived values,
the display stays correct.)

**`onChange` in the event handler, not an effect.** The handler already
knows the next set, so it reports it directly, once per click. A
`useEffect` on `selected` would also fire on mount and adds a render of lag.
The order comes from walking the tree (`options.flatMap(leafIds)`), not from
the `Set`'s insertion order.

**Performance follow-ups:** `leafIds` runs for every node on every render:
`O(n × depth)`. For thousands of nodes, precompute each node's leaves once
with `useMemo` (keyed on `options`), or store per-node counts of selected
leaves. Mention it, and build the simple version first.
</details>
