import { buildPath } from '@ex/ts-12-template-literals/templates.ts';
import { typeChecker } from './ts.js';

const { fileCompiles, compiles, code, rawCode } = typeChecker('ts-12-template-literals', 'templates.ts');

describe('12 · Template literal types: typed routes', () => {
  test('your file compiles under strict mode', () => fileCompiles());
  test('HandlerName', () =>
    compiles(`
      import type { HandlerName } from './templates';
      type _1 = Expect<Equal<HandlerName<'click'>, 'onClick'>>;
      type _2 = Expect<Equal<HandlerName<'focus' | 'blur'>, 'onFocus' | 'onBlur'>>;
    `)
  );

  test('CssLength accepts px, rem and % only', () =>
    compiles(`
      import type { CssLength } from './templates';
      const a: CssLength = '12px';
      const b: CssLength = '1.5rem';
      const c: CssLength = '50%';
      // @ts-expect-error no unit
      const d: CssLength = '12';
      // @ts-expect-error em isn't allowed
      const e: CssLength = '12em';
      // @ts-expect-error not a number
      const f: CssLength = 'bigpx';
    `)
  );

  test('CamelCase', () =>
    compiles(`
      import type { CamelCase } from './templates';
      type _1 = Expect<Equal<CamelCase<'background-color'>, 'backgroundColor'>>;
      type _2 = Expect<Equal<CamelCase<'border-top-left-radius'>, 'borderTopLeftRadius'>>;
      type _3 = Expect<Equal<CamelCase<'color'>, 'color'>>;
    `)
  );

  test('RouteParams', () =>
    compiles(`
      import type { RouteParams } from './templates';
      type _1 = Expect<Equal<RouteParams<'/users/:id/posts/:postId'>, { id: string; postId: string }>>;
      type _2 = Expect<Equal<RouteParams<'/teams/:teamId'>, { teamId: string }>>;
      type _3 = Expect<Equal<RouteParams<'/about'>, {}>>;
    `)
  );

  test('buildPath checks params against the path', () =>
    compiles(`
      import { buildPath } from './templates';
      buildPath('/users/:id/posts/:postId', { id: '1', postId: '2' });
      // @ts-expect-error postId is missing
      buildPath('/users/:id/posts/:postId', { id: '1' });
      // @ts-expect-error misspelled param
      buildPath('/teams/:teamId', { team: 'a' });
    `)
  );

  test('buildPath fills in (and encodes) the params', () => {
    expect(buildPath('/users/:id/posts/:postId', { id: '42', postId: '7' })).toBe('/users/42/posts/7');
    expect(buildPath('/search/:q', { q: 'a b' })).toBe('/search/a%20b');
    expect(buildPath('/about', {})).toBe('/about');
  });
});
