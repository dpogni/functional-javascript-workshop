import { useEffect, useState } from 'react';

// PR #519 · "Order summary with coupon support"
// Review this code: add a `// REVIEW:` comment for each problem, then fix it.

const money = (n) => `$${n.toFixed(2)}`;

export default function CartSummary({ items, coupon = null }) {
  const [lines, setLines] = useState(items);
  const [subtotal, setSubtotal] = useState(0);
  const [discount, setDiscount] = useState(0);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    setSubtotal(lines.reduce((sum, line) => sum + line.price * line.qty, 0));
  }, [lines]);

  useEffect(() => {
    const off = coupon ? subtotal * (coupon.percentOff / 100) : 0;
    setDiscount(off);
    setTotal(subtotal - off);
  }, [subtotal, coupon]);

  return (
    <section>
      <h1>Order summary</h1>
      <ul>
        {lines.map((line) => (
          <li key={line.id}>
            {line.name} × {line.qty}
          </li>
        ))}
      </ul>
      <dl>
        <dt>Subtotal</dt>
        <dd data-testid="subtotal">{money(subtotal)}</dd>
        {coupon && (
          <>
            <dt>Coupon {coupon.code}</dt>
            <dd data-testid="discount">−{money(discount)}</dd>
          </>
        )}
        <dt>Total</dt>
        <dd data-testid="total">{money(total)}</dd>
      </dl>
    </section>
  );
}
