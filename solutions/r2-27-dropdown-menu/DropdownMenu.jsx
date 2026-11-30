import { useEffect, useRef, useState } from 'react';

export default function DropdownMenu({ label, items, onSelect }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const triggerRef = useRef(null);
  const itemRefs = useRef([]);

  useEffect(() => {
    if (!open) return undefined;
    itemRefs.current[0]?.focus();
    const onPointerDown = (e) => {
      if (!rootRef.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    return () => document.removeEventListener('mousedown', onPointerDown);
  }, [open]);

  const close = () => {
    setOpen(false);
    triggerRef.current.focus();
  };

  const handleKeyDown = (e, index) => {
    const last = items.length - 1;
    const target = { ArrowDown: index === last ? 0 : index + 1, ArrowUp: index === 0 ? last : index - 1, Home: 0, End: last }[e.key];
    if (target !== undefined) {
      e.preventDefault();
      itemRefs.current[target].focus();
    } else if (e.key === 'Escape') {
      e.preventDefault();
      close();
    }
  };

  return (
    <div ref={rootRef} style={{ position: 'relative', display: 'inline-block' }}>
      <button ref={triggerRef} aria-haspopup="menu" aria-expanded={open ? 'true' : 'false'} onClick={() => setOpen((o) => !o)}>
        {label}
      </button>
      {open && (
        <div role="menu" style={{ position: 'absolute', display: 'grid', background: '#fff', border: '1px solid #ccc' }}>
          {items.map((item, i) => (
            <button
              key={item}
              ref={(el) => (itemRefs.current[i] = el)}
              role="menuitem"
              onKeyDown={(e) => handleKeyDown(e, i)}
              onClick={() => {
                onSelect?.(item);
                close();
              }}
            >
              {item}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
