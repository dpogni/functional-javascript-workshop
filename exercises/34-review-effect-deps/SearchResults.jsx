import { useEffect, useState } from 'react';

// PR #577 · "Search results with an in-stock filter and highlighting"
// Review this code: add a `// REVIEW:` comment for each problem, then fix it.

export default function SearchResults({ query, search }) {
  const [results, setResults] = useState([]);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [highlight, setHighlight] = useState('');

  const options = { inStockOnly, limit: 20 };

  useEffect(() => {
    search(query, options).then((data) => setResults(data));
  }, [query, options]);

  const h = highlight.trim().toLowerCase();

  return (
    <section>
      <h1>Results for “{query}”</h1>
      <label>
        <input type="checkbox" checked={inStockOnly} onChange={(e) => setInStockOnly(e.target.checked)} />{' '}
        In stock only
      </label>{' '}
      <label>
        Highlight <input value={highlight} onChange={(e) => setHighlight(e.target.value)} />
      </label>
      <ul>
        {results.map((item) => (
          <li key={item.id}>
            {h && item.name.toLowerCase().includes(h) ? <mark>{item.name}</mark> : item.name}
          </li>
        ))}
      </ul>
    </section>
  );
}
