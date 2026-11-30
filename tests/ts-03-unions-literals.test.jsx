import { STATUSES, canCancel, nextStatus, parseLine, summarize } from '@ex/ts-03-unions-literals/orders.ts';
import { typeChecker } from './ts.js';

const { fileCompiles, compiles, code, rawCode } = typeChecker('ts-03-unions-literals', 'orders.ts');

describe('3 · Unions & literal types: order status', () => {
  test('your file compiles under strict mode', () => fileCompiles());
  test('STATUSES keeps its exact values (readonly tuple)', () =>
    compiles(`
      import { STATUSES } from './orders';
      type _1 = Expect<Equal<typeof STATUSES, readonly ['pending', 'paid', 'shipped', 'delivered', 'cancelled']>>;
    `)
  );

  test('OrderStatus is the union of the five statuses', () =>
    compiles(`
      import type { OrderStatus } from './orders';
      type _1 = Expect<Equal<OrderStatus, 'pending' | 'paid' | 'shipped' | 'delivered' | 'cancelled'>>;
    `)
  );

  test('OrderStatus is derived from STATUSES, not written out twice', async () => {
    const source = await code();
    expect(source).toMatch(/typeof\s+STATUSES/);
  });

  test('canCancel and nextStatus only accept real statuses', () =>
    compiles(`
      import { canCancel, nextStatus, type OrderStatus } from './orders';
      type _1 = Expect<Equal<Parameters<typeof canCancel>[0], OrderStatus>>;
      type _2 = Expect<Equal<ReturnType<typeof nextStatus>, OrderStatus | null>>;
      canCancel('paid');
      // @ts-expect-error typo
      canCancel('payed');
      // @ts-expect-error not a status
      nextStatus('lost');
    `)
  );

  test('parseLine returns a [string, number] tuple', () =>
    compiles(`
      import { parseLine } from './orders';
      const [sku, qty] = parseLine('SKU-1:3');
      type _1 = Expect<Equal<typeof sku, string>>;
      type _2 = Expect<Equal<typeof qty, number>>;
      type _3 = Expect<Equal<ReturnType<typeof parseLine>, [string, number]>>;
    `)
  );

  test('Order uses OrderStatus and tuple lines', () =>
    compiles(`
      import { summarize, type Order } from './orders';
      const order: Order = { id: 'A1', status: 'paid', lines: [['SKU-1', 2]] };
      summarize(order);
      // @ts-expect-error status must be an OrderStatus
      const bad: Order = { id: 'A2', status: 'sent', lines: [] };
      // @ts-expect-error lines are [sku, qty] tuples
      const bad2: Order = { id: 'A3', status: 'paid', lines: [['SKU-1', '2']] };
    `)
  );

  test('the functions still work', () => {
    expect(STATUSES).toHaveLength(5);
    expect(canCancel('paid')).toBe(true);
    expect(canCancel('shipped')).toBe(false);
    expect(nextStatus('pending')).toBe('paid');
    expect(nextStatus('delivered')).toBeNull();
    expect(parseLine('SKU-1:3')).toEqual(['SKU-1', 3]);
    expect(summarize({ id: 'A1', status: 'paid', lines: [['a', 2], ['b', 1]] })).toBe('Order A1: 3 item(s), paid');
  });
});
