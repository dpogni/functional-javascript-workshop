import { useState } from 'react';

export function PlanOption({ name, price, selected, onSelect }) {
  return (
    <button type="button" role="radio" aria-checked={selected ? 'true' : 'false'} onClick={() => onSelect()}>
      <strong>{name}</strong> ${price}/mo
    </button>
  );
}

export default function PlanPicker({ plans, onChange }) {
  // The parent owns the selection; options just display it.
  const [selectedId, setSelectedId] = useState(null);
  const selected = plans.find((p) => p.id === selectedId);

  const select = (plan) => {
    if (plan.id === selectedId) return;
    setSelectedId(plan.id);
    onChange?.(plan);
  };

  return (
    <div>
      <div role="radiogroup" aria-label="Plans">
        {plans.map((plan) => (
          <PlanOption
            key={plan.id}
            name={plan.name}
            price={plan.price}
            selected={plan.id === selectedId}
            onSelect={() => select(plan)}
          />
        ))}
      </div>
      <p data-testid="summary">{selected ? `Selected: ${selected.name}` : 'No plan selected'}</p>
    </div>
  );
}
