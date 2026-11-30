import { getProp, pluck, pick, sortBy } from '@ex/ts-06-keyof/objects.ts';
import { typeChecker } from './ts.js';

const { fileCompiles, compiles, code, rawCode } = typeChecker('ts-06-keyof', 'objects.ts');

describe('6 · keyof & constraints: typed object access', () => {
  test('your file compiles under strict mode', () => fileCompiles());
  test('getProp returns the exact property type and rejects unknown keys', () =>
    compiles(`
      import { getProp } from './objects';
      const user = { id: 1, name: 'Ada', admin: true };
      const id = getProp(user, 'id');
      const name = getProp(user, 'name');
      type _1 = Expect<Equal<typeof id, number>>;
      type _2 = Expect<Equal<typeof name, string>>;
      // @ts-expect-error not a key of user
      getProp(user, 'nmae');
    `)
  );

  test('pluck returns an array of that property type', () =>
    compiles(`
      import { pluck } from './objects';
      const rows = [{ id: 1, name: 'Ada' }];
      const ids = pluck(rows, 'id');
      type _1 = Expect<Equal<typeof ids, number[]>>;
      // @ts-expect-error not a key
      pluck(rows, 'email');
    `)
  );

  test('pick returns Pick<T, K>', () =>
    compiles(`
      import { pick } from './objects';
      const user = { id: 1, name: 'Ada', email: 'a@x.io' };
      const p = pick(user, ['id', 'email']);
      type _1 = Expect<Equal<typeof p, Pick<{ id: number; name: string; email: string }, 'id' | 'email'>>>;
      // @ts-expect-error not a key
      pick(user, ['id', 'age']);
    `)
  );

  test('sortBy returns the item type and only accepts real keys', () =>
    compiles(`
      import { sortBy } from './objects';
      const rows = [{ id: 2, name: 'B' }];
      const sorted = sortBy(rows, 'name');
      type _1 = Expect<Equal<typeof sorted, { id: number; name: string }[]>>;
      // @ts-expect-error not a key
      sortBy(rows, 'age');
    `)
  );

  test('no any in your file', async () => {
    expect(await code()).not.toMatch(/\bany\b/);
  });

  test('the functions still work; sortBy does not mutate its input', () => {
    const user = { id: 1, name: 'Ada', email: 'a@x.io' };
    expect(getProp(user, 'name')).toBe('Ada');
    expect(pluck([user, { ...user, id: 2 }], 'id')).toEqual([1, 2]);
    expect(pick(user, ['id', 'email'])).toEqual({ id: 1, email: 'a@x.io' });
    const rows = Object.freeze([{ n: 'b' }, { n: 'a' }, { n: 'c' }]);
    expect(sortBy(rows, 'n').map((r) => r.n)).toEqual(['a', 'b', 'c']);
    expect(rows.map((r) => r.n)).toEqual(['b', 'a', 'c']);
  });
});
