import { useState } from 'react';

export default function SwatchPicker({ colors, initial = null, onChange }) {
  const [selected, setSelected] = useState(initial);
  const [hovered, setHovered] = useState(null);

  const pick = (name) => {
    const next = name === selected ? null : name; // click again to clear
    setSelected(next);
    onChange?.(next);
  };

  const label = hovered ? `Hover: ${hovered}` : selected ? `Selected: ${selected}` : 'Pick a color';

  return (
    <div>
      <div role="radiogroup" aria-label="Color" onMouseLeave={() => setHovered(null)} style={{ display: 'flex', gap: 8 }}>
        {colors.map((c) => (
          <button
            key={c.name}
            type="button"
            role="radio"
            aria-label={c.name}
            aria-checked={c.name === selected ? 'true' : 'false'}
            onClick={() => pick(c.name)}
            onMouseEnter={() => setHovered(c.name)}
            style={{ width: 32, height: 32, borderRadius: '50%', background: c.hex, border: c.name === selected ? '3px solid #111' : '1px solid #999' }}
          />
        ))}
      </div>
      <p data-testid="color-label">{label}</p>
    </div>
  );
}
