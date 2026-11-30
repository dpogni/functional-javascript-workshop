import { toPublic, applyPatch, ROLE_LABELS } from '@ex/ts-09-utility-types/profile.ts';
import { typeChecker } from './ts.js';

const { fileCompiles, compiles, code, rawCode } = typeChecker('ts-09-utility-types', 'profile.ts');

describe('9 · Utility types: user profile API', () => {
  test('your file compiles under strict mode', () => fileCompiles());
  test('PublicUser and NewUser', () =>
    compiles(`
      import type { User, PublicUser, NewUser } from './profile';
      type _1 = Expect<Equal<PublicUser, Omit<User, 'password'>>>;
      type _2 = Expect<Equal<keyof PublicUser, 'id' | 'name' | 'email' | 'role' | 'createdAt'>>;
      type _3 = Expect<Equal<NewUser, Omit<User, 'id' | 'createdAt'>>>;
    `)
  );

  test('UserPatch: NewUser with everything optional', () =>
    compiles(`
      import type { User, UserPatch } from './profile';
      type _1 = Expect<Equal<UserPatch, Partial<Omit<User, 'id' | 'createdAt'>>>>;
      const p: UserPatch = { name: 'Ada' };
      // @ts-expect-error ids can't be patched
      const q: UserPatch = { id: 2 };
    `)
  );

  test('RoleLabels, FrozenUser and Session', () =>
    compiles(`
      import type { User, RoleLabels, FrozenUser, Session } from './profile';
      type _1 = Expect<Equal<RoleLabels, Record<'admin' | 'member' | 'guest', string>>>;
      type _2 = Expect<Equal<FrozenUser, Readonly<User>>>;
      type _3 = Expect<Equal<Session, { userId: number; role: 'admin' | 'member' | 'guest'; expiresAt: number }>>;
    `)
  );

  test('Session is derived from createSession, not written out', async () => {
    expect(await code()).toMatch(/Session\s*=\s*ReturnType<\s*typeof\s+createSession\s*>/);
  });

  test('the functions and constant use the derived types', () =>
    compiles(`
      import { toPublic, applyPatch, ROLE_LABELS, type User, type PublicUser, type UserPatch, type RoleLabels } from './profile';
      type _1 = Expect<Equal<ReturnType<typeof toPublic>, PublicUser>>;
      type _2 = Expect<Equal<Parameters<typeof applyPatch>[1], UserPatch>>;
      type _3 = Expect<Equal<typeof ROLE_LABELS, RoleLabels>>;
    `)
  );

  test('toPublic really drops the password; applyPatch is immutable', () => {
    const user = { id: 1, name: 'Ada', email: 'a@x.io', password: 'secret', role: 'admin', createdAt: new Date(0) };
    const pub = toPublic(user);
    expect('password' in pub).toBe(false);
    expect(pub.name).toBe('Ada');
    const patched = applyPatch(user, { name: 'Ada L.' });
    expect(patched.name).toBe('Ada L.');
    expect(user.name).toBe('Ada');
    expect(ROLE_LABELS.guest).toBe('Guest');
  });
});
