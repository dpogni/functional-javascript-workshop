// PR #712 · "Inventory helpers" (reviewed and fixed)

export const CATEGORIES = ['fruit', 'dairy', 'bakery'] as const;
export type Category = (typeof CATEGORIES)[number];

export type Product = {
  sku: string;
  name: string;
  category: Category;
  price: number;
  stock: number;
};

export function isCategory(value: string): value is Category {
  return CATEGORIES.some((c) => c === value);
}

// Callers must handle "not found".
export function findProduct(products: readonly Product[], sku: string): Product | undefined {
  return products.find((p) => p.sku === sku);
}

export function stockValueByCategory(products: readonly Product[]): Record<Category, number> {
  // Every category present from the start, so the Record type is true.
  const totals: Record<Category, number> = { fruit: 0, dairy: 0, bakery: 0 };
  for (const p of products) totals[p.category] += p.price * p.stock;
  for (const category of CATEGORIES) totals[category] = Math.round(totals[category] * 100) / 100;
  return totals;
}

export function restock(products: readonly Product[], sku: string, amount: number): Product[] {
  if (!findProduct(products, sku)) throw new Error(`Unknown SKU: ${sku}`);
  return products.map((p) => (p.sku === sku ? { ...p, stock: p.stock + amount } : p));
}

export function parseCsvLine(line: string): Product | null {
  const parts = line.split(',').map((s) => s.trim());
  if (parts.length !== 5) return null;
  const [sku, name, category, priceText, stockText] = parts;
  const price = Number(priceText);
  const stock = Number(stockText);
  if (!sku || !name || !isCategory(category)) return null;
  if (priceText === '' || !Number.isFinite(price) || !Number.isInteger(stock) || stockText === '') return null;
  return { sku, name, category, price, stock };
}
