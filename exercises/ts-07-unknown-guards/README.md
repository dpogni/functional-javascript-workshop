# 7 · unknown & type guards: parsing JSON safely

**Stage:** 2 · Generics & safe types · **Level:** Intermediate · **Topic:** `unknown`, type predicates (`value is T`), validation · **File:** `parse.ts`

**Builds on:** narrowing (4).  
**New here:** treating outside data as **`unknown`**, and writing your own **type guards** (`function isUser(x: unknown): x is User`) so narrowing works on data TypeScript can't see, like API responses and `localStorage`.

`JSON.parse` returns `any`. So does `response.json()`. If you write
`JSON.parse(text) as User[]`, TypeScript believes you, and a server change
becomes a crash three components away.

The safe path: treat it as `unknown` (TypeScript makes you check before using
it), and check it with a **type guard**, a function whose return type
`value is User` tells TypeScript what a `true` result means:

```ts
function isUser(value: unknown): value is User { … }
if (isUser(data)) data.name;   // ✓ data is a User here
```

## Your task

`parse.ts` trusts its input with `any` and `as`. Rewrite it safely (no `any`,
no `as` casts):

- **`isUser(value: unknown): value is User`** → `true` only for an object with
  a numeric `id`, a string `name`, and, if present, a string `email`.
- **`parseUsers(json: string): User[]`** → parses, then returns the users.
  Throw `new Error('Invalid user data')` if the result isn't an array of valid
  users. (`JSON.parse`'s own error is fine for malformed JSON.)
- **`getErrorMessage(error: unknown): string`** → for use in `catch` blocks: an
  `Error`'s message, a thrown string as-is, otherwise `'Unknown error'`.

## Check it

Press **▶ Run tests**, or `npm run check ts-7`.

<details><summary>Hint</summary>

```ts
export function isUser(value: unknown): value is User {
  if (typeof value !== 'object' || value === null) return false;
  if (!('id' in value) || typeof value.id !== 'number') return false;
  …
}
const data: unknown = JSON.parse(json);
if (!Array.isArray(data) || !data.every(isUser)) throw new Error('Invalid user data');
```
After `'id' in value`, TypeScript lets you read `value.id` (as `unknown`).
</details>

<details><summary>Topics to read (official TypeScript docs)</summary>

- [The `unknown` type](https://www.typescriptlang.org/docs/handbook/2/functions.html#unknown)
- [Using type predicates](https://www.typescriptlang.org/docs/handbook/2/narrowing.html#using-type-predicates)
- [The `in` operator narrowing](https://www.typescriptlang.org/docs/handbook/2/narrowing.html#the-in-operator-narrowing)
- [`useUnknownInCatchVariables`](https://www.typescriptlang.org/tsconfig/#useUnknownInCatchVariables)
</details>

<details><summary>Full explainer (spoilers)</summary>

**One solution**

```ts
export function isUser(value: unknown): value is User {
  if (typeof value !== 'object' || value === null) return false;
  if (!('id' in value) || typeof value.id !== 'number') return false;
  if (!('name' in value) || typeof value.name !== 'string') return false;
  if ('email' in value && typeof value.email !== 'string') return false;
  return true;
}

export function parseUsers(json: string): User[] {
  const data: unknown = JSON.parse(json);
  if (!Array.isArray(data) || !data.every(isUser)) throw new Error('Invalid user data');
  return data;
}
```

**`any` vs `unknown`**

Both accept anything. The difference is what you can do next: `any` lets you
do *everything* unchecked; `unknown` lets you do *nothing* until you narrow
it. Data from outside your program (APIs, storage, `postMessage`, URL params)
is `unknown`, whatever you hope it is.

**Type guards are trusted**

TypeScript doesn't verify that `isUser` really checks what it claims. A guard
that returns `true` too easily is just a fancier `as`. Keep guards small and
close to the type they check, and test them (as this exercise does).

**`data.every(isUser)` narrows the array**

`every` has a type-predicate overload: when the callback is a guard, a `true`
result narrows `unknown[]` to `User[]`. `filter(isUser)` similarly returns
`User[]`.

**`catch (error)` is `unknown`**

Under `strict`, catch variables are `unknown` because anything can be thrown:
strings, objects, `undefined`. `getErrorMessage` is the standard helper for it.

**In real projects: schema libraries**

Hand-written guards are fine for small shapes. For whole APIs, teams use
**Zod**, Valibot or similar: you write the schema once, and get both the
runtime check and the type (`z.infer<typeof UserSchema>`). Same idea,
less boilerplate.
</details>
