// TODO: make List and Select generic (see README.md).

export function List({ items, getKey, renderItem, emptyText = 'Nothing here' }: {
  items: any[];
  getKey: (item: any) => any;
  renderItem: (item: any, index: number) => any;
  emptyText?: string;
}) {
  if (items.length === 0) return <p>{emptyText}</p>;
  return (
    <ul>
      {items.map((item, index) => (
        <li key={getKey(item)}>{renderItem(item, index)}</li>
      ))}
    </ul>
  );
}

export function Select({ label, options, value, getLabel, getValue, onChange }: {
  label: string;
  options: any[];
  value: any;
  getLabel: (option: any) => string;
  getValue: (option: any) => string;
  onChange: (option: any) => void;
}) {
  return (
    <label>
      {label}{' '}
      <select
        value={value === null ? '' : getValue(value)}
        onChange={(e) => {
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
