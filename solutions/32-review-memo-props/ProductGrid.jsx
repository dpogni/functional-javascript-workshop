import { memo, useCallback, useMemo, useState } from 'react';
import { trackRender } from './renderTracker.js';

// PR #541 · "Product grid: memoize cards so adding to cart is fast" (reviewed and fixed)

// Constant props live outside the component: same object on every render.
const CARD_STYLE = { padding: 8, borderBottom: '1px solid #ddd' };
const LABELS = { add: 'Add' };

const ProductCard = memo(function ProductCard({ product, style, labels, formatPrice, onAdd }) {
  trackRender(product.id);
  return (
    <li style={style}>
      <strong>{product.name}</strong> <span>{formatPrice(product.price)}</span>{' '}
      <button aria-label={`${labels.add} ${product.name}`} onClick={() => onAdd(product.id)}>
        {labels.add}
      </button>
    </li>
  );
});

export default function ProductGrid({ products, currency = 'USD' }) {
  const [cart, setCart] = useState([]);

  // Rebuilt only when the currency changes, and then cards *should* re-render.
  const formatPrice = useMemo(() => {
    const formatter = new Intl.NumberFormat('en-US', { style: 'currency', currency });
    return (n) => formatter.format(n);
  }, [currency]);

  // Stable, and the updater means it never reads a stale `cart`.
  const addToCart = useCallback((id) => setCart((prev) => [...prev, id]), []);

  return (
    <section>
      <h1>Products</h1>
      <p data-testid="cart-count">Cart: {cart.length}</p>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            style={CARD_STYLE}
            labels={LABELS}
            formatPrice={formatPrice}
            onAdd={addToCart}
          />
        ))}
      </ul>
    </section>
  );
}
