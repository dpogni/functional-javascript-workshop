import { useCallback, useMemo, useState } from 'react';

// PR #866 · "Sales report" (reviewed and fixed)
// Sales arrive sorted by date, oldest first.

export default function SalesReport({ sales, currency = 'USD', onExport }) {
  const [minAmount, setMinAmount] = useState(0);
  const [newestFirst, setNewestFirst] = useState(true);

  const rows = useMemo(() => sales.filter((s) => s.amount >= minAmount), [sales, minAmount]);
  // A reversed copy: never reverse the cached array in place.
  const ordered = useMemo(() => (newestFirst ? [...rows].reverse() : rows), [rows, newestFirst]);
  const fmt = useMemo(() => new Intl.NumberFormat('en-US', { style: 'currency', currency }), [currency]);
  const handleExport = useCallback(() => onExport(ordered.map((r) => r.id)), [ordered, onExport]);

  return (
    <section>
      <h1>Sales</h1>
      <label>
        Minimum amount <input type="number" value={minAmount} onChange={(e) => setMinAmount(Number(e.target.value))} />
      </label>
      <label>
        <input type="checkbox" checked={newestFirst} onChange={(e) => setNewestFirst(e.target.checked)} /> Newest first
      </label>
      <table>
        <tbody>
          {ordered.map((r) => (
            <tr key={r.id}>
              <td>{r.date}</td>
              <td>{fmt.format(r.amount)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <button onClick={handleExport}>Export</button>
    </section>
  );
}
