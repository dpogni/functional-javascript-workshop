// PR #712 · "Inventory helpers"
// Review this code: add a `// REVIEW:` comment for each problem, then fix it.

export const CATEGORIES = ['fruit', 'dairy', 'bakery'] as const;
export type Category = (typeof CATEGORIES)[number];

export type Product = {
  sku: string;
  name: string;
  category: Category;
  price: number;
  stock: number;
};

export function findProduct(products: readonly Product[], sku: string): Product {
  return products.find((p) => p.sku === sku)!;
}

export function stockValueByCategory(products: readonly Product[]): Record<Category, number> {
  const totals = {} as Record<Category, number>;
  for (const p of products) {
    totals[p.category] = (totals[p.category] ?? 0) + p.price * p.stock;
  }
  for (const key of Object.keys(totals) as Category[]) {
    totals[key] = Math.round(totals[key] * 100) / 100;
  }
  return totals;
}

export function restock(products: readonly Product[], sku: string, amount: number): Product[] {
  const product = findProduct(products, sku);
  // @ts-ignore
  product.stock += amount;
  return products as Product[];
}

export function parseCsvLine(line: string): any {
  const [sku, name, category, price, stock] = line.split(',');
  return { sku, name, category: category as Category, price: Number(price), stock: Number(stock) };
}
