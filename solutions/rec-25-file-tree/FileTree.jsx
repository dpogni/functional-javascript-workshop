import { useState } from 'react';

const countFiles = (node) =>
  node.children ? node.children.reduce((n, child) => n + countFiles(child), 0) : 1;

// Folders first, then files, each alphabetical. Copy first: never sort a prop in place.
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
