import { addTax, formatPrice, totalCents, parseQuantity } from '@ex/ts-01-annotations/pricing.ts';
import { typeChecker } from './ts.js';

const { fileCompiles, compiles } = typeChecker('ts-01-annotations', 'pricing.ts');

describe('1 · Annotations: pricing helpers', () => {
  test('your file compiles under strict mode (no implicit any)', () => fileCompiles());

  test('addTax takes and returns a number', () =>
    compiles(`
        import { addTax } from './pricing';
        type _1 = Expect<Equal<Parameters<typeof addTax>, [amount: number]>>;
        type _2 = Expect<Equal<ReturnType<typeof addTax>, number>>;
      `)
  );

  test('formatPrice(cents: number, currency?: string): string', () =>
    compiles(`
        import { formatPrice } from './pricing';
        const a: string = formatPrice(1999);
        const b: string = formatPrice(500, 'EUR');
        type _1 = Expect<Equal<ReturnType<typeof formatPrice>, string>>;
        // @ts-expect-error cents must be a number
        formatPrice('1999');
        // @ts-expect-error currency must be a string
        formatPrice(1999, 1);
      `)
  );

  test('totalCents takes a list of { price: number; qty: number } and returns a number', () =>
    compiles(`
        import { totalCents } from './pricing';
        const t = totalCents([{ price: 100, qty: 2 }]);
        type _1 = Expect<Equal<typeof t, number>>;
        // @ts-expect-error price must be a number
        totalCents([{ price: '100', qty: 2 }]);
        // @ts-expect-error qty is required
        totalCents([{ price: 100 }]);
      `)
  );

  test('parseQuantity(input: string) returns exactly number | null', () =>
    compiles(`
        import { parseQuantity } from './pricing';
        const q = parseQuantity('3');
        type _1 = Expect<Equal<typeof q, number | null>>;
        // @ts-expect-error input is a string
        parseQuantity(3);
      `)
  );

  test('the functions still work', () => {
    expect(addTax(100)).toBeCloseTo(120);
    expect(formatPrice(1999)).toBe('$19.99');
    expect(formatPrice(500, 'EUR')).toBe('€5.00');
    expect(totalCents([{ price: 250, qty: 2 }, { price: 100, qty: 1 }])).toBe(600);
    expect(parseQuantity('3')).toBe(3);
    expect(parseQuantity('0')).toBeNull();
    expect(parseQuantity('2.5')).toBeNull();
    expect(parseQuantity('abc')).toBeNull();
  });
});
