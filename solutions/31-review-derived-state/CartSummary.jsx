// PR #519 · "Order summary with coupon support" (reviewed and fixed)
//
// Nothing here is state: every value is calculated from the props during render.
// That removes the stale copy of `items` and the extra renders the effects caused.

const money = (n) => `$${n.toFixed(2)}`;

export default function CartSummary({ items, coupon = null }) {
  const subtotal = items.reduce((sum, line) => sum + line.price * line.qty, 0);
  const discount = coupon ? subtotal * (coupon.percentOff / 100) : 0;
  const total = subtotal - discount;

  return (
    <section>
      <h1>Order summary</h1>
      <ul>
        {items.map((line) => (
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
