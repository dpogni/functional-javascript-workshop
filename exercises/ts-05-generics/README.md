# 5 · Generics: collection helpers

**Stage:** 2 · Generics & safe types · **Level:** Beginner · **Topic:** Generic functions & type parameters · **File:** `collections.ts`

**Builds on:** annotations (1), tuples (3).  
**New here:** **generics**: functions that work for any type while keeping track of *which* type, so `first([1, 2])` is a `number` and `first(["a"])` a `string`.

Typing a helper as `(items: any[]) => any` makes it compile, and makes every
caller lose their types. A type parameter is a placeholder the caller's
arguments fill in:

```ts
function first<T>(items: readonly T[]): T | undefined { return items[0]; }
first([1, 2, 3]);        // T = number  → number | undefined
first(['a', 'b']);       // T = string  → string | undefined
```

You almost never write `first<number>(…)` yourself: TypeScript **infers** `T`.

## Your task

`collections.ts` uses `any`, so callers get `any` back. Make every function
generic (and remove every `any`):

- **`first(items)`** and **`last(items)`** → the element type, or `undefined`.
  Accept read-only arrays too (`readonly T[]`).
- **`pair(a, b)`** → a tuple of the two argument types: `pair(1, 'x')` is
  `[number, string]`.
- **`groupBy(items, keyOf)`** → an object from each key to the items with that
  key. The key type comes from `keyOf`'s return type (a string, number or
  symbol). The result is `Partial<Record<Key, Item[]>>`: not every possible
  key is guaranteed to be present.
- **`uniqueBy(items, keyOf)`** → `Item[]`, keeping the first item for each key.

## Check it

Press **▶ Run tests**, or `npm run check ts-5`.

<details><summary>Hint</summary>

```ts
export function first<T>(items: readonly T[]): T | undefined
export function pair<A, B>(a: A, b: B): [A, B]
export function groupBy<T, K extends PropertyKey>(items: readonly T[], keyOf: (item: T) => K): Partial<Record<K, T[]>>
```
`PropertyKey` is TypeScript's name for `string | number | symbol`.
</details>

<details><summary>Topics to read (official TypeScript docs)</summary>

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Generic functions & inference](https://www.typescriptlang.org/docs/handbook/2/functions.html#generic-functions)
- [Generic constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints)
- [`Record` and `Partial`](https://www.typescriptlang.org/docs/handbook/utility-types.html)
</details>

<details><summary>Full explainer (spoilers)</summary>

**One solution**

```ts
export function first<T>(items: readonly T[]): T | undefined { return items[0]; }
export function pair<A, B>(a: A, b: B): [A, B] { return [a, b]; }
export function groupBy<T, K extends PropertyKey>(items: readonly T[], keyOf: (item: T) => K): Partial<Record<K, T[]>> {
  const groups: Partial<Record<K, T[]>> = {};
  for (const item of items) (groups[keyOf(item)] ??= []).push(item);
  return groups;
}
```

**How inference works here**

For `groupBy(users, (u) => u.role)`, TypeScript infers `T = User` from
`users`, then checks the callback with `u: User`, and infers `K` from what it
returns, `'admin' | 'member'`. The result type is
`Partial<Record<'admin' | 'member', User[]>>`. Callers get autocompletion on
the keys and must handle a missing group. No annotations at the call site.

**`readonly T[]` in parameters**

A `readonly` array parameter accepts both mutable and readonly arrays
(including `as const` ones). A plain `T[]` parameter rejects readonly arrays.
Read-only parameters are also a promise to callers that you won't mutate their
data.

**Why `Partial<Record<K, T[]>>` and not `Record<K, T[]>`?**

If `K` is `'admin' | 'member'` and no admins exist, `groups.admin` is
`undefined`. `Record` would claim it's always an array, and the type would lie.
(Libraries differ here: lodash's types use the looser version.)

**Naming type parameters**

`T`, `K`, `V` are conventional for short helpers. In bigger generic code,
descriptive names (`TItem`, `TKey`) read better.

**`any` vs generics**

`any` turns checking off and spreads: everything derived from an `any` is
`any`. A generic keeps the relationship between input and output ("you get
back what you put in"). Reach for `unknown` (exercise 7) when you really
don't know a type, and generics when the caller does.
</details>
