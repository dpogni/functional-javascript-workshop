import { memo, useState } from 'react';
import { trackRender } from './renderTracker.js';

// PR #541 · "Product grid: memoize cards so adding to cart is fast"
// Review this code: add a `// REVIEW:` comment for each problem, then fix it.
// Keep the trackRender call: the grader uses it to count card renders.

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

  const formatter = new Intl.NumberFormat('en-US', { style: 'currency', currency });
  const addToCart = (id) => setCart([...cart, id]);

  return (
    <section>
      <h1>Products</h1>
      <p data-testid="cart-count">Cart: {cart.length}</p>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            style={{ padding: 8, borderBottom: '1px solid #ddd' }}
            labels={{ add: 'Add' }}
            formatPrice={(n) => formatter.format(n)}
            onAdd={addToCart}
          />
        ))}
      </ul>
    </section>
  );
}
