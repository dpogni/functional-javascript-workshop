// Annotated (reference solution). Parameters always need types; return types
// could be inferred, but writing them on exported functions documents the
// contract and catches mistakes inside the function.

export const TAX_RATE = 0.2;

export function addTax(amount: number): number {
  return amount * (1 + TAX_RATE);
}

export function formatPrice(cents: number, currency: string = 'USD'): string {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(cents / 100);
}

export function totalCents(items: { price: number; qty: number }[]): number {
  return items.reduce((sum, item) => sum + item.price * item.qty, 0);
}

export function parseQuantity(input: string): number | null {
  const n = Number(input);
  return Number.isInteger(n) && n > 0 ? n : null;
}
