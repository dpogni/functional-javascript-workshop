import { fullName, displayCity, withNickname, createUser } from '@ex/ts-02-object-types/users.ts';
import { typeChecker } from './ts.js';

const { fileCompiles, compiles, code, rawCode } = typeChecker('ts-02-object-types', 'users.ts');

describe('2 · Object types: user records', () => {
  test('your file compiles under strict mode', () => fileCompiles());
  test('Address has string street, city and postcode', () =>
    compiles(`
      import type { Address } from './users';
      type _1 = Expect<Equal<keyof Address, 'street' | 'city' | 'postcode'>>;
      type _2 = Expect<Equal<Address['city'], string>>;
      type _3 = Expect<Equal<Address['postcode'], string>>;
    `)
  );

  test('User has exactly the listed properties', () =>
    compiles(`
      import type { User, Address } from './users';
      type _1 = Expect<Equal<keyof User, 'id' | 'firstName' | 'lastName' | 'nickname' | 'address' | 'createdAt'>>;
      type _2 = Expect<Equal<User['id'], number>>;
      type _3 = Expect<Equal<User['createdAt'], Date>>;
      type _4 = Expect<Equal<User['address'], Address | undefined>>;
      const extra: User = {
        id: 1, firstName: 'Ada', lastName: 'Lovelace', createdAt: new Date(),
        // @ts-expect-error age is not part of User
        age: 36,
      };
    `)
  );

  test('nickname and address are optional; id is readonly', () =>
    compiles(`
      import type { User } from './users';
      const u: User = { id: 1, firstName: 'Ada', lastName: 'Lovelace', createdAt: new Date() };
      type _1 = Expect<Equal<User['nickname'], string | undefined>>;
      // @ts-expect-error id can't be reassigned
      u.id = 2;
      u.firstName = 'Augusta';
    `)
  );

  test('the functions are typed with User', () =>
    compiles(`
      import { fullName, displayCity, withNickname, createUser, type User } from './users';
      type _1 = Expect<Equal<Parameters<typeof fullName>, [user: User]>>;
      type _2 = Expect<Equal<ReturnType<typeof fullName>, string>>;
      type _3 = Expect<Equal<ReturnType<typeof displayCity>, string>>;
      type _4 = Expect<Equal<ReturnType<typeof withNickname>, User>>;
      type _5 = Expect<Equal<Parameters<typeof withNickname>[1], string>>;
      type _6 = Expect<Equal<ReturnType<typeof createUser>, User>>;
      // @ts-expect-error a plain object missing fields isn't a User
      fullName({ firstName: 'Ada' });
    `)
  );

  test('the functions still work, and withNickname does not modify its input', () => {
    const ada = createUser('Ada', 'Lovelace');
    const grace = createUser('Grace', 'Hopper');
    expect(grace.id).toBe(ada.id + 1);
    expect(ada.createdAt).toBeInstanceOf(Date);
    expect(fullName(ada)).toBe('Ada Lovelace');
    expect(displayCity(ada)).toBe('Unknown');
    expect(displayCity({ ...ada, address: { street: '1 Main St', city: 'London', postcode: 'N1' } })).toBe('London');
    const nicknamed = withNickname(ada, 'Countess');
    expect(nicknamed.nickname).toBe('Countess');
    expect(ada.nickname).toBeUndefined();
  });
});
