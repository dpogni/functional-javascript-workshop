# 25 · Recursive components: a file explorer

**Stage:** 7 · Recursion in React · **Level:** Intermediate · **Topic:** A component that renders itself, state per node · **File:** `FileTree.jsx`

**Builds on:** tree basics (10), React state and lists.  
**New here:** a **recursive component**: a component that renders itself
for each child. React components are functions, so they can recurse like any
other function, and each rendered instance gets **its own state**. That's
how file explorers, nested comments, menus and org charts are built.

```jsx
function Node({ node }) {
  return (
    <li>
      {node.name}
      {node.children && <ul>{node.children.map((c) => <Node key={c.name} node={c} />)}</ul>}
    </li>
  );
}
```

## Your task

Build `FileTree` in `FileTree.jsx`. It gets a `tree` prop: a folder
`{ name, children: [...] }`. Children are folders (they have a `children`
array, maybe empty) or files (no `children`).

Render a `<ul>` with one item for the root folder:

- **Folders** render a `<button>` whose text is exactly the folder's name,
  with `aria-expanded` set to `true` / `false`. Clicking it toggles the
  folder open or closed. After the button, show the number of **files** in
  the folder at any depth, in parentheses: `(3)`.
- An **open** folder renders a nested `<ul>` with its children: **subfolders
  first, then files, each in alphabetical order** (like VS Code). An open,
  empty folder shows a single `<li>` with the text `(empty)`.
- **Files** render an `<li>` with their name.
- The **root starts open**; every other folder starts closed. Each folder
  opens and closes independently.

Keep the heading from the starter.

## Check it

Press **▶ Run tests**, or `npm run check rec-25`.

<details><summary>Hint</summary>

Split it in two: `FileTree` renders the outer `<section>` and `<ul>`, and a
recursive `Node` component renders one item, with its own
`const [open, setOpen] = useState(defaultOpen)`. Pass `defaultOpen` to the
root's `Node` only.

Two plain recursive helpers do the rest:

```js
const countFiles = (node) =>
  node.children ? node.children.reduce((n, child) => n + countFiles(child), 0) : 1;

const sortChildren = (children) =>
  [...children].sort((a, b) => Number(!!b.children) - Number(!!a.children) || a.name.localeCompare(b.name));
```

`[...children]` first: `sort` changes the array it's called on, and that
array is a prop.
</details>

<details><summary>Topics to read</summary>

- [Rendering lists](https://react.dev/learn/rendering-lists) (and keys)
- [State is isolated and private](https://react.dev/learn/state-a-components-memory#state-is-isolated-and-private)
- [Preserving and resetting state](https://react.dev/learn/preserving-and-resetting-state)
- [`aria-expanded` (MDN)](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Attributes/aria-expanded)
</details>

<details><summary>Full explainer (spoilers)</summary>

```jsx
import { useState } from 'react';

const countFiles = (node) =>
  node.children ? node.children.reduce((n, child) => n + countFiles(child), 0) : 1;

const sortChildren = (children) =>
  [...children].sort((a, b) => Number(!!b.children) - Number(!!a.children) || a.name.localeCompare(b.name));

function Node({ node, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);
  if (!node.children) return <li>{node.name}</li>;
  return (
    <li>
      <button type="button" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        {node.name}
      </button>{' '}
      <span>({countFiles(node)})</span>
      {open && (
        <ul>
          {node.children.length === 0 ? (
            <li>(empty)</li>
          ) : (
            sortChildren(node.children).map((child) => <Node key={child.name} node={child} />)
          )}
        </ul>
      )}
    </li>
  );
}

export default function FileTree({ tree }) {
  return (
    <section>
      <h1>Files</h1>
      <ul>
        <Node node={tree} defaultOpen />
      </ul>
    </section>
  );
}
```

**Same recursion, now in JSX.** `Node` is the tree template from exercise
10: handle this node, then map over the children with the same function. The
base case is a file (no `children`), which renders a plain `<li>`. A closed
folder is a base case too: it renders no children at all, which is also why
a huge tree stays fast: only open folders render.

**State per instance.** Every `<Node>` in the rendered tree is a separate
component instance with its own `open` state, so folders toggle
independently without any parent bookkeeping. React matches instances
between renders by position and `key`; names are unique among siblings, so
they make good keys.

**State is lost on unmount.** Closing a folder unmounts its children, so
subfolders forget whether they were open. If that matters, **lift the state
up**: keep a `Set` of open paths in `FileTree` and pass `isOpen` / `onToggle`
down (useful anyway for "expand all" or for saving the state in the URL).
That's the design question interviewers usually push on next.

**Accessibility.** A `<button>` with `aria-expanded` is announced as
"expanded / collapsed" and works with the keyboard for free. A full
[tree view](https://www.w3.org/WAI/ARIA/apg/patterns/treeview/) adds
`role="tree"`, `role="treeitem"` and arrow-key navigation.

**Don't sort a prop in place.** `children.sort(...)` would reorder the
caller's data during render, a side effect React can't see. Copy first
(or use `toSorted`).
</details>
