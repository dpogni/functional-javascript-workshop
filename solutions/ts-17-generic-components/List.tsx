import type { ReactNode } from 'react';

export type ListProps<T> = {
  items: readonly T[];
  getKey: (item: T) => string | number;
  renderItem: (item: T, index: number) => ReactNode;
  emptyText?: string;
};

// T is inferred from `items`, then checked against getKey and renderItem.
export function List<T>({ items, getKey, renderItem, emptyText = 'Nothing here' }: ListProps<T>) {
  if (items.length === 0) return <p>{emptyText}</p>;
  return (
    <ul>
      {items.map((item, index) => (
        <li key={getKey(item)}>{renderItem(item, index)}</li>
      ))}
    </ul>
  );
}

export type SelectProps<T> = {
  label: string;
  options: readonly T[];
  value: T | null;
  getLabel: (option: T) => string;
  getValue: (option: T) => string;
  onChange: (option: T) => void;
};

export function Select<T>({ label, options, value, getLabel, getValue, onChange }: SelectProps<T>) {
  return (
    <label>
      {label}{' '}
      <select
        value={value === null ? '' : getValue(value)}
        onChange={(e) => {
          // Map the DOM's string back to the typed option.
          const found = options.find((o) => getValue(o) === e.target.value);
          if (found !== undefined) onChange(found);
        }}
      >
        <option value="" disabled>
          Choose…
        </option>
        {options.map((o) => (
          <option key={getValue(o)} value={getValue(o)}>
            {getLabel(o)}
          </option>
        ))}
      </select>
    </label>
  );
}
