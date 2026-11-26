import { useEffect, useState } from 'react';

// PR #577 · "Search results with an in-stock filter and highlighting" (reviewed and fixed)

export default function SearchResults({ query, search }) {
  const [results, setResults] = useState([]);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [highlight, setHighlight] = useState('');

  useEffect(() => {
    // Build the options inside the effect, so the dependencies are plain values
    // that only change when the search should actually run again.
    const options = { inStockOnly, limit: 20 };
    let ignore = false;
    search(query, options).then((data) => {
      if (!ignore) setResults(data); // drop responses from an outdated search
    });
    return () => {
      ignore = true;
    };
  }, [query, inStockOnly, search]);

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
