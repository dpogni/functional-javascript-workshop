import { useRef, useState } from 'react';

export default function SegmentedControl({ label, options, value, onChange }) {
  const [internal, setInternal] = useState(options[0]);
  const controlled = value !== undefined;
  const selected = controlled ? value : internal;
  const refs = useRef([]);

  const choose = (index) => {
    const option = options[index];
    if (!controlled) setInternal(option);
    onChange?.(option);
    refs.current[index]?.focus();
  };

  const handleKeyDown = (e, index) => {
    const last = options.length - 1;
    const target = {
      ArrowRight: index === last ? 0 : index + 1,
      ArrowDown: index === last ? 0 : index + 1,
      ArrowLeft: index === 0 ? last : index - 1,
      ArrowUp: index === 0 ? last : index - 1,
      Home: 0,
      End: last,
    }[e.key];
    if (target === undefined) return;
    e.preventDefault();
    choose(target);
  };

  return (
    <div role="radiogroup" aria-label={label}>
      {options.map((option, i) => (
        <button
          key={option}
          ref={(el) => (refs.current[i] = el)}
          type="button"
          role="radio"
          aria-checked={option === selected ? 'true' : 'false'}
          tabIndex={option === selected ? 0 : -1}
          onClick={() => choose(i)}
          onKeyDown={(e) => handleKeyDown(e, i)}
        >
          {option}
        </button>
      ))}
    </div>
  );
}
