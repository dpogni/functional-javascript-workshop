import { typeChecker } from './ts.js';

const { fileCompiles, compiles, code, rawCode } = typeChecker('ts-11-conditional-types', 'conditional.ts');

describe('11 · Conditional types & infer', () => {
  test('your file compiles under strict mode', () => fileCompiles());
  test('IsString', () =>
    compiles(`
      import type { IsString } from './conditional';
      type _1 = Expect<Equal<IsString<'hi'>, true>>;
      type _2 = Expect<Equal<IsString<string>, true>>;
      type _3 = Expect<Equal<IsString<42>, false>>;
    `)
  );

  test('ElementType works for arrays and readonly arrays', () =>
    compiles(`
      import type { ElementType } from './conditional';
      type _1 = Expect<Equal<ElementType<string[]>, string>>;
      type _2 = Expect<Equal<ElementType<readonly ['a', 'b']>, 'a' | 'b'>>;
      type _3 = Expect<Equal<ElementType<number>, never>>;
    `)
  );

  test('MyAwaited unwraps nested promises', () =>
    compiles(`
      import type { MyAwaited } from './conditional';
      type _1 = Expect<Equal<MyAwaited<Promise<number>>, number>>;
      type _2 = Expect<Equal<MyAwaited<Promise<Promise<string>>>, string>>;
      type _3 = Expect<Equal<MyAwaited<boolean>, boolean>>;
    `)
  );

  test('MyReturnType and FirstArg', () =>
    compiles(`
      import type { MyReturnType, FirstArg } from './conditional';
      type _1 = Expect<Equal<MyReturnType<() => string>, string>>;
      type _2 = Expect<Equal<MyReturnType<(a: number, b: string) => Promise<boolean>>, Promise<boolean>>>;
      type _3 = Expect<Equal<FirstArg<(id: number, name: string) => void>, number>>;
      type _4 = Expect<Equal<FirstArg<() => void>, never>>;
    `)
  );

  test('ToArray distributes over unions; ToArrayTogether does not', () =>
    compiles(`
      import type { ToArray, ToArrayTogether } from './conditional';
      type _1 = Expect<Equal<ToArray<string | number>, string[] | number[]>>;
      type _2 = Expect<Equal<ToArrayTogether<string | number>, (string | number)[]>>;
      type _3 = Expect<Equal<ToArray<boolean>, false[] | true[]>>;
    `)
  );

  test('built yourself, not with the built-in helpers', async () => {
    expect(await code()).not.toMatch(/\b(ReturnType|Parameters|Awaited)</);
  });
});
