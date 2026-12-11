import { useState } from 'react';

// The ids of every leaf at or under a node, in tree order.
const leafIds = (node) => (node.children ? node.children.flatMap(leafIds) : [node.id]);

function Option({ node, selected, onToggle }) {
  // Derived from the selected leaves on every render: never out of sync.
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
            if (el) el.indeterminate = some && !all; // a DOM property, not an attribute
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
    <section>
      <h1>Choose items</h1>
      <ul>
        {options.map((node) => (
          <Option key={node.id} node={node} selected={selected} onToggle={toggle} />
        ))}
      </ul>
    </section>
  );
}
