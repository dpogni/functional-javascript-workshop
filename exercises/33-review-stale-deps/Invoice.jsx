import { useCallback, useMemo, useState } from 'react';

// PR #558 · "Invoice editor: sort lines, add a note, submit"
// Review this code: add a `// REVIEW:` comment for each problem, then fix it.

const money = (n) => `$${n.toFixed(2)}`;

export default function Invoice({ items, taxRate, onSubmit }) {
  const [sortBy, setSortBy] = useState('name');
  const [note, setNote] = useState('');

  const sortedItems = useMemo(
    () => items.sort((a, b) => (a[sortBy] > b[sortBy] ? 1 : -1)),
    [items]
  );

  const subtotal = useMemo(() => items.reduce((sum, i) => sum + i.price * i.qty, 0), [items]);
  const total = useMemo(() => subtotal * (1 + taxRate), [subtotal]);

  const handleSubmit = useCallback(() => {
    onSubmit({ note, total });
  }, [total]);

  return (
    <section>
      <h1>Invoice</h1>
      <label>
        Sort by{' '}
        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="name">Name</option>
          <option value="price">Price</option>
        </select>
      </label>
      <table>
        <tbody>
          {sortedItems.map((item) => (
            <tr key={item.id}>
              <td>{item.name}</td>
              <td>{item.qty}</td>
              <td>{money(item.price)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>Tax: {Math.round(taxRate * 100)}%</p>
      <p>
        Total: <span data-testid="total">{money(total)}</span>
      </p>
      <label>
        Note <textarea value={note} onChange={(e) => setNote(e.target.value)} />
      </label>
      <button onClick={handleSubmit}>Submit invoice</button>
    </section>
  );
}
