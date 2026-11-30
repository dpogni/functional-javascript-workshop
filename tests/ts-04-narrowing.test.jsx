import { area, describeValue } from '@ex/ts-04-narrowing/shapes.ts';
import { typeChecker } from './ts.js';

const { fileCompiles, compiles, code, rawCode } = typeChecker('ts-04-narrowing', 'shapes.ts');

describe('4 · Narrowing & discriminated unions: shapes', () => {
  test('your file compiles under strict mode', () => fileCompiles());
  test('Shape is a union of exactly circle, rect and triangle', () =>
    compiles(`
      import type { Shape } from './shapes';
      type _1 = Expect<Equal<Shape['kind'], 'circle' | 'rect' | 'triangle'>>;
      type _2 = Expect<Equal<Extract<Shape, { kind: 'circle' }>, { kind: 'circle'; radius: number }>>;
      type _3 = Expect<Equal<Extract<Shape, { kind: 'rect' }>, { kind: 'rect'; width: number; height: number }>>;
      type _4 = Expect<Equal<Extract<Shape, { kind: 'triangle' }>, { kind: 'triangle'; base: number; height: number }>>;
    `)
  );

  test('impossible shapes are rejected', () =>
    compiles(`
      import type { Shape } from './shapes';
      const ok: Shape = { kind: 'circle', radius: 2 };
      // @ts-expect-error circles have a radius, not a width
      const a: Shape = { kind: 'circle', width: 2 };
      // @ts-expect-error a rect needs a height
      const b: Shape = { kind: 'rect', width: 2 };
      // @ts-expect-error unknown kind
      const c: Shape = { kind: 'hexagon', side: 2 };
    `)
  );

  test('callers can narrow on kind', () =>
    compiles(`
      import type { Shape } from './shapes';
      function radiusOf(s: Shape): number | null {
        if (s.kind === 'circle') return s.radius;
        return null;
      }
    `)
  );

  test('describeValue accepts string | number | Date | null and returns a string', () =>
    compiles(`
      import { describeValue } from './shapes';
      type _1 = Expect<Equal<Parameters<typeof describeValue>[0], string | number | Date | null>>;
      type _2 = Expect<Equal<ReturnType<typeof describeValue>, string>>;
      // @ts-expect-error booleans aren't accepted
      describeValue(true);
    `)
  );

  test('no shortcuts: no !, as or any', async () => {
    const source = await code();
    expect(source).not.toMatch(/\bany\b/);
    expect(source).not.toMatch(/\bas\s+(?!const\b)\w/);
    expect(source).not.toMatch(/\w[)\]]?!\./);
    expect(source).not.toMatch(/\w!\s*[*/+-]/);
  });

  test('the functions still work', () => {
    expect(area({ kind: 'circle', radius: 1 })).toBeCloseTo(Math.PI);
    expect(area({ kind: 'rect', width: 2, height: 3 })).toBe(6);
    expect(area({ kind: 'triangle', base: 4, height: 3 })).toBe(6);
    expect(describeValue('hi')).toBe('text "hi"');
    expect(describeValue(3.14159)).toBe('number 3.14');
    expect(describeValue(new Date('2024-01-02T00:00:00Z'))).toBe('date 2024-01-02');
    expect(describeValue(null)).toBe('nothing');
  });
});
