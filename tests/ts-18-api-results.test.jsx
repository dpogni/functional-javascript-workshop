import { ok, err, isTodo, arrayOf, fetchJson } from '@ex/ts-18-api-results/api.ts';
import { typeChecker } from './ts.js';

const { fileCompiles, compiles, code, rawCode } = typeChecker('ts-18-api-results', 'api.ts');

describe('18 · Typed API calls: Result & validation', () => {
  test('your file compiles under strict mode', () => fileCompiles());
  test('Result is a discriminated union with a default error type', () =>
    compiles(`
      import type { Result } from './api';
      type _1 = Expect<Equal<Result<number>, { ok: true; value: number } | { ok: false; error: string }>>;
      type _2 = Expect<Equal<Result<number, Error>, { ok: true; value: number } | { ok: false; error: Error }>>;
    `)
  );

  test('ok and err fit any Result', () =>
    compiles(`
      import { ok, err, type Result } from './api';
      const a = ok(1);
      const b = err('nope');
      type _1 = Expect<Equal<typeof a, Result<number, never>>>;
      type _2 = Expect<Equal<typeof b, Result<never, string>>>;
      const c: Result<number> = Math.random() > 0.5 ? ok(1) : err('nope');
    `)
  );

  test('isTodo and arrayOf are type guards', () =>
    compiles(`
      import { isTodo, arrayOf, type Todo } from './api';
      type _1 = Expect<Equal<typeof isTodo, (value: unknown) => value is Todo>>;
      const isTodos = arrayOf(isTodo);
      type _2 = Expect<Equal<typeof isTodos, (value: unknown) => value is Todo[]>>;
    `)
  );

  test('fetchJson infers the data type from the validator', () =>
    compiles(`
      import { fetchJson, arrayOf, isTodo, type Todo, type Result } from './api';
      async function load() {
        const result = await fetchJson('/api/todos', arrayOf(isTodo));
        type _1 = Expect<Equal<typeof result, Result<Todo[]>>>;
        if (result.ok) {
          const first: Todo | undefined = result.value[0];
        } else {
          const message: string = result.error;
        }
        // @ts-expect-error check ok first
        result.value;
      }
    `)
  );

  test('no any, and no `as` casts', async () => {
    const source = await code();
    expect(source).not.toMatch(/\bany\b/);
    expect(source).not.toMatch(/\bas\s+(?!const\b)\w/);
  });

  const fakeFetch = (respond) => async () => respond();
  const json = (body, status = 200) => ({ ok: status < 400, status, json: async () => body });
  const todo = { id: 1, title: 'Write tests', completed: false };

  test('fetchJson returns ok(data) for valid responses', async () => {
    const result = await fetchJson('/api/todos', arrayOf(isTodo), fakeFetch(() => json([todo])));
    expect(result).toEqual({ ok: true, value: [todo] });
  });

  test('fetchJson turns every failure into err(...) without throwing', async () => {
    const validate = arrayOf(isTodo);
    expect(await fetchJson('/x', validate, fakeFetch(() => json(null, 404)))).toEqual({ ok: false, error: 'HTTP 404' });
    expect(await fetchJson('/x', validate, fakeFetch(() => ({ ok: true, status: 200, json: async () => { throw new SyntaxError('bad'); } })))).toEqual({ ok: false, error: 'Invalid JSON' });
    expect(await fetchJson('/x', validate, fakeFetch(() => json([{ id: '1' }])))).toEqual({ ok: false, error: 'Unexpected response shape' });
    expect(await fetchJson('/x', validate, async () => { throw new TypeError('Failed to fetch'); })).toEqual({ ok: false, error: 'Network error' });
  });

  test('isTodo checks every field', () => {
    expect(isTodo(todo)).toBe(true);
    expect(isTodo({ ...todo, completed: 'no' })).toBe(false);
    expect(isTodo(null)).toBe(false);
    expect(arrayOf(isTodo)([todo, todo])).toBe(true);
    expect(arrayOf(isTodo)(todo)).toBe(false);
  });
});
