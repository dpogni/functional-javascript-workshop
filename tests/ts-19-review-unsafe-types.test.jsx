import { findProduct, stockValueByCategory, restock, parseCsvLine } from '@ex/ts-19-review-unsafe-types/inventory.ts';
import { typeChecker } from './ts.js';

const { fileCompiles, compiles, code, rawCode } = typeChecker('ts-19-review-unsafe-types', 'inventory.ts');

describe('19 · Code review: types that lie', () => {
  test('your file compiles under strict mode', () => fileCompiles());
  test('no any, as-casts, non-null assertions or ts-ignore comments', async () => {
    const raw = await code();
    expect(raw).not.toMatch(/\bany\b/);
    expect(raw).not.toMatch(/\bas\s+(?!const\b)\w/);
    expect(raw).not.toMatch(/[\w)\]]!(?!=)/);
  });

  test('no @ts-ignore or @ts-expect-error comments', async () => {
    expect(await rawCode()).not.toMatch(/@ts-(ignore|expect-error|nocheck)/);
  });

  test('signatures tell the truth', () =>
    compiles(`
      import { findProduct, stockValueByCategory, restock, parseCsvLine, type Product, type Category } from './inventory';
      type _1 = Expect<Equal<ReturnType<typeof findProduct>, Product | undefined>>;
      type _2 = Expect<Equal<ReturnType<typeof stockValueByCategory>, Record<Category, number>>>;
      type _3 = Expect<Equal<ReturnType<typeof restock>, Product[]>>;
      type _4 = Expect<Equal<ReturnType<typeof parseCsvLine>, Product | null>>;
      type _5 = Expect<Equal<Category, 'fruit' | 'dairy' | 'bakery'>>;
      const p = findProduct([], 'x');
      // @ts-expect-error p may be undefined
      p.price;
    `)
  );

  const products = () =>
    Object.freeze([
      Object.freeze({ sku: 'A1', name: 'Apples', category: 'fruit', price: 0.5, stock: 10 }),
      Object.freeze({ sku: 'M1', name: 'Milk', category: 'dairy', price: 1.2, stock: 3 }),
    ]);

  test('findProduct returns undefined for unknown SKUs', () => {
    expect(findProduct(products(), 'M1')?.name).toBe('Milk');
    expect(findProduct(products(), 'ZZ')).toBeUndefined();
  });

  test('stockValueByCategory includes every category, with 0 for empty ones', () => {
    expect(stockValueByCategory(products())).toEqual({ fruit: 5, dairy: 3.6, bakery: 0 });
    expect(stockValueByCategory([])).toEqual({ fruit: 0, dairy: 0, bakery: 0 });
  });

  test('restock returns a new array and rejects unknown SKUs', () => {
    const list = products();
    const updated = restock(list, 'A1', 5);
    expect(updated.find((p) => p.sku === 'A1').stock).toBe(15);
    expect(list[0].stock).toBe(10);
    expect(() => restock(list, 'ZZ', 1)).toThrow('Unknown SKU: ZZ');
  });

  test('parseCsvLine validates every field', () => {
    expect(parseCsvLine('B1,Bread,bakery,2.5,4')).toEqual({ sku: 'B1', name: 'Bread', category: 'bakery', price: 2.5, stock: 4 });
    expect(parseCsvLine('B1, Bread , bakery ,2.5,4')).toEqual({ sku: 'B1', name: 'Bread', category: 'bakery', price: 2.5, stock: 4 });
    expect(parseCsvLine('T1,Teddy,toys,9,1')).toBeNull();
    expect(parseCsvLine('B1,Bread,bakery,2.5')).toBeNull();
    expect(parseCsvLine('B1,Bread,bakery,cheap,4')).toBeNull();
    expect(parseCsvLine('B1,Bread,bakery,2.5,1.5')).toBeNull();
    expect(parseCsvLine('')).toBeNull();
  });
});
