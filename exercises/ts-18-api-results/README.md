# 18 · Typed API calls: Result & validation

**Stage:** 5 · Real-world TypeScript · **Level:** Advanced · **Topic:** `Result<T, E>`, async generics, guard composition · **File:** `api.ts`

**Builds on:** type guards (7), generics (5), discriminated unions (4).  
**New here:** typing **failure** as well as success: a `Result` union instead of throwing, a generic `fetchJson` whose return type comes from a validator, and composing guards (`arrayOf(isTodo)`).

`fetch(...).then((r) => r.json())` gives you `Promise<any>`, and errors (404s,
bad JSON, wrong shape) travel as exceptions the type system can't see.

A `Result` type makes failure part of the return type, so callers must
handle it:

```ts
type Result<T, E = string> = { ok: true; value: T } | { ok: false; error: E };
const result = await fetchJson('/api/todos', arrayOf(isTodo));
if (result.ok) result.value;   // Todo[]
else result.error;             // string
```

## Your task

Implement `api.ts` (no `any`, no `as` casts):

- **`Result<T, E = string>`**: the union above. Helpers **`ok(value)`** and
  **`err(error)`** build each side (`ok(1)` is a `Result<number, never>`,
  `err('x')` a `Result<never, string>`).
- **`Todo`**: `{ id: number; title: string; completed: boolean }`, and a guard
  **`isTodo(value: unknown): value is Todo`**.
- **`arrayOf(guard)`**: takes a guard for `T` and returns a guard for `T[]`.
- **`fetchJson(url, validate, fetcher = fetch)`**: returns a
  `Promise<Result<T>>` where `T` comes from `validate`. It never throws:
  - response not ok → `err('HTTP 404')` (the status code)
  - body isn't valid JSON → `err('Invalid JSON')`
  - JSON doesn't pass `validate` → `err('Unexpected response shape')`
  - otherwise `ok(data)`
  - `fetcher` rejects (network down) → `err('Network error')`

`fetcher` has the same type as `fetch` (`typeof fetch`), so tests can pass a fake.

## Check it

Press **▶ Run tests**, or `npm run check ts-18`.

<details><summary>Hint</summary>

```ts
export function ok<T>(value: T): Result<T, never> { return { ok: true, value }; }

export function arrayOf<T>(guard: (value: unknown) => value is T) {
  return (value: unknown): value is T[] => Array.isArray(value) && value.every(guard);
}

export async function fetchJson<T>(
  url: string,
  validate: (data: unknown) => data is T,
  fetcher: typeof fetch = fetch
): Promise<Result<T>> { … }
```
Give `response.json()`'s result an explicit `unknown` type.
</details>

<details><summary>Topics to read (official TypeScript docs)</summary>

- [Using type predicates](https://www.typescriptlang.org/docs/handbook/2/narrowing.html#using-type-predicates)
- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Discriminated unions](https://www.typescriptlang.org/docs/handbook/2/narrowing.html#discriminated-unions)
- [The `never` type](https://www.typescriptlang.org/docs/handbook/2/narrowing.html#the-never-type)
</details>

<details><summary>Full explainer (spoilers)</summary>

**One solution (fetchJson)**

```ts
export async function fetchJson<T>(url: string, validate: (data: unknown) => data is T, fetcher: typeof fetch = fetch): Promise<Result<T>> {
  let response: Response;
  try { response = await fetcher(url); } catch { return err('Network error'); }
  if (!response.ok) return err(`HTTP ${response.status}`);
  let data: unknown;
  try { data = await response.json(); } catch { return err('Invalid JSON'); }
  return validate(data) ? ok(data) : err('Unexpected response shape');
}
```

**Why `ok` returns `Result<T, never>`**

`never` is assignable to everything, so `ok(todos)` (a
`Result<Todo[], never>`) fits wherever a `Result<Todo[], string>` is expected,
without a type argument. The same trick makes `err('x')` fit any success type.

**Inference from a type guard**

`fetchJson('/api/todos', arrayOf(isTodo))`: `arrayOf(isTodo)` has type
`(value: unknown) => value is Todo[]`, so `T = Todo[]`, and the result is
`Result<Todo[]>`. The validator is the single source of the response type.
There's no `fetchJson<Todo[]>(…)` that merely *claims* it.

**Errors as values vs exceptions**

Exceptions aren't in function types: nothing reminds callers to handle a 404.
With `Result`, `result.value` doesn't even compile until you've checked
`result.ok`. It's popular for data-layer code. UI code often converts back to
thrown errors at the boundary for React error boundaries or TanStack Query,
which expect a rejected promise.

**Injecting `fetcher`**

Passing `fetch` as a parameter (defaulting to the real one) makes the function
testable without global mocks, the same reason exercise 29 in the React track
passes `fetchUser` as a prop.
</details>
