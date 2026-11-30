import { assertNever, describePayment, feePercent } from '@ex/ts-08-exhaustive/payments.ts';
import { typeChecker } from './ts.js';

const { fileCompiles, compiles, code, rawCode } = typeChecker('ts-08-exhaustive', 'payments.ts');

describe('8 · Exhaustive checks with never: payment methods', () => {
  test('your file compiles under strict mode', () => fileCompiles());
  test('Payment includes the crypto method', () =>
    compiles(`
      import type { Payment } from './payments';
      type _1 = Expect<Equal<Payment['method'], 'card' | 'paypal' | 'bank' | 'crypto'>>;
      type _2 = Expect<Equal<Extract<Payment, { method: 'crypto' }>, { method: 'crypto'; wallet: string }>>;
    `)
  );

  test('assertNever only accepts never, and never returns', () =>
    compiles(`
      import { assertNever } from './payments';
      type _1 = Expect<Equal<typeof assertNever, (value: never) => never>>;
      // @ts-expect-error a string is not never
      assertNever('card');
    `)
  );

  test('both switches end in an exhaustiveness check, not a fallback', async () => {
    const source = await code();
    const defaults = source.match(/default:\s*[^;]*;/g) ?? [];
    expect(defaults).toHaveLength(2);
    for (const branch of defaults) expect(branch).toMatch(/assertNever\(|satisfies never|:\s*never\s*=/);
  });

  test('the functions handle every method', () => {
    expect(describePayment({ method: 'card', last4: '4242' })).toBe('Card ending 4242');
    expect(describePayment({ method: 'bank', iban: 'GB00XXXX1234' })).toBe('Bank transfer 1234');
    expect(describePayment({ method: 'crypto', wallet: '0xab12cd34ef' })).toBe('Crypto wallet 0xab12…');
    expect(feePercent({ method: 'card', last4: '1' })).toBe(2.9);
    expect(feePercent({ method: 'paypal', email: 'a@x.io' })).toBe(3.4);
    expect(feePercent({ method: 'bank', iban: 'x' })).toBe(0);
    expect(feePercent({ method: 'crypto', wallet: 'x' })).toBe(1.5);
  });

  test('assertNever throws on bad data at runtime', () => {
    expect(() => describePayment({ method: 'cash' })).toThrow();
    expect(() => assertNever('x')).toThrow();
  });
});
