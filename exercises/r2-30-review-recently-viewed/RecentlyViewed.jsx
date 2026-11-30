import { useEffect, useState } from 'react';
import { readRecent, writeRecent, trackView, withCurrent } from './recentStore.js';

// PR #820 · "Recently viewed products"
// Review this code: add a `// REVIEW:` comment for each problem, then fix it.

export default function RecentlyViewed({ productId, products }) {
  const [recent, setRecent] = useState(readRecent());
  const [open, setOpen] = useState(true);

  trackView(productId);

  // Put the current product at the front.
  useEffect(() => {
    setRecent((prev) => withCurrent(prev, productId));
  }, [productId]);

  // Persist.
  useEffect(() => {
    writeRecent(recent);
  }, [recent]);

  const remove = (id) => {
    const index = recent.indexOf(id);
    recent.splice(index, 1);
    setRecent([...recent]);
  };

  const others = recent.filter((id) => id !== productId && products[id]);

  return (
    <section>
      <h2>Recently viewed</h2>
      <button onClick={() => setOpen(!open)}>{open ? 'Hide' : 'Show'}</button>
      {open && (
        <ul>
          {others.map((id) => (
            <li key={id}>
              {products[id]}{' '}
              <button aria-label={`Remove ${products[id]}`} onClick={() => remove(id)}>
                ×
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
