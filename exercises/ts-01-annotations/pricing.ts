// TODO: add type annotations so this file compiles under `strict` (see README.md).
// The logic is already correct; this exercise is only about the types.

export const TAX_RATE = 0.2;

export function addTax(amount) {
  return amount * (1 + TAX_RATE);
}

export function formatPrice(cents, currency = 'USD') {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(cents / 100);
}

export function totalCents(items) {
  return items.reduce((sum, item) => sum + item.price * item.qty, 0);
}

export function parseQuantity(input) {
  const n = Number(input);
  return Number.isInteger(n) && n > 0 ? n : null;
}
