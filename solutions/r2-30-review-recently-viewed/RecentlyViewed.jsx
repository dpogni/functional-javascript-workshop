import { useEffect, useState } from 'react';
import { readRecent, writeRecent, trackView, withCurrent } from './recentStore.js';

// PR #820 · "Recently viewed products" (reviewed and fixed)

export default function RecentlyViewed({ productId, products }) {
  // Lazy initializer: read storage on the first render only.
  const [recent, setRecent] = useState(readRecent);
  const [open, setOpen] = useState(true);

  // Once per product view, not once per render.
  useEffect(() => {
    trackView(productId);
  }, [productId]);

  useEffect(() => {
    setRecent((prev) => withCurrent(prev, productId));
  }, [productId]);

  useEffect(() => {
    writeRecent(recent);
  }, [recent]);

  // A new array; never touch the current one.
  const remove = (id) => setRecent((prev) => prev.filter((x) => x !== id));

  const others = recent.filter((id) => id !== productId && products[id]);

  return (
    <section>
      <h2>Recently viewed</h2>
      <button onClick={() => setOpen((o) => !o)}>{open ? 'Hide' : 'Show'}</button>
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
