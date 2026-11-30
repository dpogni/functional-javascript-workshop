import { isUser, parseUsers, getErrorMessage } from '@ex/ts-07-unknown-guards/parse.ts';
import { typeChecker } from './ts.js';

const { fileCompiles, compiles, code, rawCode } = typeChecker('ts-07-unknown-guards', 'parse.ts');

describe('7 · unknown & type guards: parsing JSON safely', () => {
  test('your file compiles under strict mode', () => fileCompiles());
  test('isUser is a type guard over unknown', () =>
    compiles(`
      import { isUser, type User } from './parse';
      type _1 = Expect<Equal<typeof isUser, (value: unknown) => value is User>>;
      const data: unknown = JSON.parse('{}');
      if (isUser(data)) {
        const name: string = data.name;
      }
    `)
  );

  test('parseUsers returns User[]; getErrorMessage takes unknown', () =>
    compiles(`
      import { parseUsers, getErrorMessage, type User } from './parse';
      type _1 = Expect<Equal<ReturnType<typeof parseUsers>, User[]>>;
      type _2 = Expect<Equal<Parameters<typeof getErrorMessage>, [error: unknown]>>;
      try {
        parseUsers('[]');
      } catch (e) {
        const message: string = getErrorMessage(e);
      }
    `)
  );

  test('no any and no `as` casts', async () => {
    const source = await code();
    expect(source).not.toMatch(/\bany\b/);
    expect(source).not.toMatch(/\bas\s+(?!const\b)\w/);
  });

  test('isUser checks every field', () => {
    expect(isUser({ id: 1, name: 'Ada' })).toBe(true);
    expect(isUser({ id: 1, name: 'Ada', email: 'a@x.io' })).toBe(true);
    expect(isUser({ id: '1', name: 'Ada' })).toBe(false);
    expect(isUser({ id: 1 })).toBe(false);
    expect(isUser({ id: 1, name: 'Ada', email: 42 })).toBe(false);
    expect(isUser(null)).toBe(false);
    expect(isUser('Ada')).toBe(false);
    expect(isUser([1, 'Ada'])).toBe(false);
  });

  test('parseUsers returns valid users and rejects anything else', () => {
    expect(parseUsers('[{"id":1,"name":"Ada"}]')).toEqual([{ id: 1, name: 'Ada' }]);
    expect(() => parseUsers('{"id":1,"name":"Ada"}')).toThrow('Invalid user data');
    expect(() => parseUsers('[{"id":1}]')).toThrow('Invalid user data');
    expect(() => parseUsers('not json')).toThrow();
  });

  test('getErrorMessage handles errors, strings and anything else', () => {
    expect(getErrorMessage(new Error('boom'))).toBe('boom');
    expect(getErrorMessage('plain')).toBe('plain');
    expect(getErrorMessage(undefined)).toBe('Unknown error');
    expect(getErrorMessage({ code: 1 })).toBe('Unknown error');
  });
});
