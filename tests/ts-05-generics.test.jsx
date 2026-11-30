import { first, last, pair, groupBy, uniqueBy } from '@ex/ts-05-generics/collections.ts';
import { typeChecker } from './ts.js';

const { fileCompiles, compiles, code, rawCode } = typeChecker('ts-05-generics', 'collections.ts');

describe('5 · Generics: collection helpers', () => {
  test('your file compiles under strict mode', () => fileCompiles());
  test('first and last return the element type or undefined', () =>
    compiles(`
      import { first, last } from './collections';
      const n = first([1, 2, 3]);
      const s = last(['a', 'b']);
      type _1 = Expect<Equal<typeof n, number | undefined>>;
      type _2 = Expect<Equal<typeof s, string | undefined>>;
    `)
  );

  test('first accepts readonly arrays and keeps literal types', () =>
    compiles(`
      import { first } from './collections';
      const sizes = ['S', 'M', 'L'] as const;
      const f = first(sizes);
      type _1 = Expect<Equal<typeof f, 'S' | 'M' | 'L' | undefined>>;
    `)
  );

  test('pair returns a tuple of both argument types', () =>
    compiles(`
      import { pair } from './collections';
      const p = pair(1, 'x');
      type _1 = Expect<Equal<typeof p, [number, string]>>;
    `)
  );

  test('groupBy infers item and key types', () =>
    compiles(`
      import { groupBy } from './collections';
      type User = { name: string; role: 'admin' | 'member' };
      const users: User[] = [];
      const byRole = groupBy(users, (u) => u.role);
      type _1 = Expect<Equal<typeof byRole, Partial<Record<'admin' | 'member', User[]>>>>;
      // @ts-expect-error the callback receives a User
      groupBy(users, (u) => u.nope);
    `)
  );

  test('uniqueBy returns the item type', () =>
    compiles(`
      import { uniqueBy } from './collections';
      const u = uniqueBy([{ id: 1 }, { id: 1 }], (x) => x.id);
      type _1 = Expect<Equal<typeof u, { id: number }[]>>;
    `)
  );

  test('no any in your file', async () => {
    expect(await code()).not.toMatch(/\bany\b/);
  });

  test('the functions still work', () => {
    expect(first([1, 2])).toBe(1);
    expect(first([])).toBeUndefined();
    expect(last([1, 2])).toBe(2);
    expect(pair(1, 'x')).toEqual([1, 'x']);
    expect(groupBy([1, 2, 3, 4], (n) => (n % 2 ? 'odd' : 'even'))).toEqual({ odd: [1, 3], even: [2, 4] });
    expect(uniqueBy([{ id: 1, v: 'a' }, { id: 1, v: 'b' }, { id: 2, v: 'c' }], (x) => x.id)).toEqual([
      { id: 1, v: 'a' },
      { id: 2, v: 'c' },
    ]);
  });
});
