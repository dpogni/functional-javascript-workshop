import { useMemo, useState } from 'react';

const COLUMNS = [
  { key: 'date', label: 'Date', sortable: true },
  { key: 'customer', label: 'Customer' },
  { key: 'status', label: 'Status' },
  { key: 'total', label: 'Total', sortable: true },
];
const money = (n) => `$${n.toFixed(2)}`;

export default function OrderTable({ orders, pageSize = 4 }) {
  const [status, setStatus] = useState('all');
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState(null);
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return orders.filter((o) => (status === 'all' || o.status === status) && o.customer.toLowerCase().includes(q));
  }, [orders, status, query]);

  const sorted = useMemo(() => {
    if (!sort) return filtered;
    const sign = sort.direction === 'ascending' ? 1 : -1;
    return [...filtered].sort((a, b) => {
      const x = a[sort.key];
      const y = b[sort.key];
      return sign * (x < y ? -1 : x > y ? 1 : 0);
    });
  }, [filtered, sort]);

  const pageCount = Math.max(1, Math.ceil(sorted.length / pageSize));
  const current = Math.min(page, pageCount);
  const visible = sorted.slice((current - 1) * pageSize, current * pageSize);

  const sortBy = (key) => {
    setSort((s) => (s?.key === key ? { key, direction: s.direction === 'ascending' ? 'descending' : 'ascending' } : { key, direction: 'ascending' }));
    setPage(1);
  };

  return (
    <div>
      <label>
        Status{' '}
        <select value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }}>
          <option value="all">All</option>
          <option value="paid">Paid</option>
          <option value="pending">Pending</option>
          <option value="refunded">Refunded</option>
        </select>
      </label>{' '}
      <label>
        Search customers <input value={query} onChange={(e) => { setQuery(e.target.value); setPage(1); }} />
      </label>
      <table>
        <thead>
          <tr>
            {COLUMNS.map((c) => (
              <th key={c.key} aria-sort={c.sortable ? (sort?.key === c.key ? sort.direction : 'none') : undefined}>
                {c.sortable ? (
                  <button onClick={() => sortBy(c.key)}>
                    {c.label}
                    <span aria-hidden="true">{sort?.key === c.key ? (sort.direction === 'ascending' ? ' ▲' : ' ▼') : ''}</span>
                  </button>
                ) : (
                  c.label
                )}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {visible.length === 0 ? (
            <tr>
              <td colSpan={4}>No orders match</td>
            </tr>
          ) : (
            visible.map((o) => (
              <tr key={o.id}>
                <td>{o.date}</td>
                <td>{o.customer}</td>
                <td>{o.status}</td>
                <td>{money(o.total)}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
      <button onClick={() => setPage(current - 1)} disabled={current === 1}>
        Previous
      </button>{' '}
      <span data-testid="page-info">
        Page {current} of {pageCount}
      </span>{' '}
      <button onClick={() => setPage(current + 1)} disabled={current === pageCount}>
        Next
      </button>
    </div>
  );
}
