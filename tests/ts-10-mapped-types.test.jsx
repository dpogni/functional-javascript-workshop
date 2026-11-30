import { typeChecker } from './ts.js';

const { fileCompiles, compiles, code, rawCode } = typeChecker('ts-10-mapped-types', 'mapped.ts');

describe('10 · Mapped types: build your own utilities', () => {
  test('your file compiles under strict mode', () => fileCompiles());
  const user = `type User = { id: number; name: string; email: string; admin: boolean };`;

  test('MyPartial makes every property optional', () =>
    compiles(`
      import type { MyPartial } from './mapped';
      ${user}
      type _1 = Expect<Equal<MyPartial<User>, { id?: number; name?: string; email?: string; admin?: boolean }>>;
    `)
  );

  test('MyReadonly and Mutable add and remove readonly', () =>
    compiles(`
      import type { MyReadonly, Mutable } from './mapped';
      ${user}
      type _1 = Expect<Equal<MyReadonly<User>, { readonly id: number; readonly name: string; readonly email: string; readonly admin: boolean }>>;
      type _2 = Expect<Equal<Mutable<{ readonly a: string; readonly b?: number }>, { a: string; b?: number }>>;
    `)
  );

  test('Nullable allows null on every property', () =>
    compiles(`
      import type { Nullable } from './mapped';
      type _1 = Expect<Equal<Nullable<{ a: string; b: number }>, { a: string | null; b: number | null }>>;
    `)
  );

  test('Getters renames keys to getX() methods', () =>
    compiles(`
      import type { Getters } from './mapped';
      ${user}
      type _1 = Expect<Equal<Getters<User>, { getId: () => number; getName: () => string; getEmail: () => string; getAdmin: () => boolean }>>;
    `)
  );

  test('PickByValue keeps only properties of the given type', () =>
    compiles(`
      import type { PickByValue } from './mapped';
      ${user}
      type _1 = Expect<Equal<PickByValue<User, string>, { name: string; email: string }>>;
      type _2 = Expect<Equal<PickByValue<User, number | boolean>, { id: number; admin: boolean }>>;
    `)
  );

  test('built yourself, not with Partial / Readonly / Required', async () => {
    expect(await code()).not.toMatch(/\b(Partial|Readonly|Required)</);
  });
});
