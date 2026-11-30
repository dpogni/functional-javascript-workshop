# 6 · keyof & constraints: typed object access

**Stage:** 2 · Generics & safe types · **Level:** Intermediate · **Topic:** `keyof`, indexed access `T[K]`, `extends` constraints · **File:** `objects.ts`

**Builds on:** generics (5).  
**New here:** **`keyof`** (the union of an object type's keys), **indexed access** `T[K]` (the type of one property), and **constraints** (`K extends keyof T`) that tie two type parameters together.

```ts
type User = { id: number; name: string };
type Keys = keyof User;        // 'id' | 'name'
type Name = User['name'];      // string
```

Combine them with generics and a function like `getProp(user, 'name')` can
return exactly `string`, and reject `getProp(user, 'nmae')` at compile time.
This is how typed form libraries, table column definitions and
`useState`-style APIs work.

## Your task

Type the helpers in `objects.ts` so they're exact and reject unknown keys
(no `any`, no `string` for keys):

- **`getProp(obj, key)`** → the type of that property: `getProp(user, 'id')` is `number`.
- **`pluck(items, key)`** → an array of that property's type.
- **`pick(obj, keys)`** → an object with only those keys: the result type is
  `Pick<T, K>`, with `keys` a readonly array of keys.
- **`sortBy(items, key)`** → a **new** sorted array of the same item type
  (don't sort the input in place).

## Check it

Press **▶ Run tests**, or `npm run check ts-6`.

<details><summary>Hint</summary>

```ts
export function getProp<T, K extends keyof T>(obj: T, key: K): T[K]
export function pluck<T, K extends keyof T>(items: readonly T[], key: K): T[K][]
export function pick<T, K extends keyof T>(obj: T, keys: readonly K[]): Pick<T, K>
```
Inside `pick`, build the result as `Partial<Pick<T, K>>` while filling it,
or start from `{} as Pick<T, K>` (one of the few honest uses of `as`: the
loop is what makes it true).
</details>

<details><summary>Topics to read (official TypeScript docs)</summary>

- [`keyof` Type Operator](https://www.typescriptlang.org/docs/handbook/2/keyof-types.html)
- [Indexed Access Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
- [Using Type Parameters in Generic Constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#using-type-parameters-in-generic-constraints)
- [`Pick`](https://www.typescriptlang.org/docs/handbook/utility-types.html#picktype-keys)
</details>

<details><summary>Full explainer (spoilers)</summary>

**One solution**

```ts
export function getProp<T, K extends keyof T>(obj: T, key: K): T[K] { return obj[key]; }
export function pluck<T, K extends keyof T>(items: readonly T[], key: K): T[K][] {
  return items.map((item) => item[key]);
}
export function pick<T, K extends keyof T>(obj: T, keys: readonly K[]): Pick<T, K> {
  const result = {} as Pick<T, K>;
  for (const key of keys) result[key] = obj[key];
  return result;
}
export function sortBy<T, K extends keyof T>(items: readonly T[], key: K): T[] {
  return [...items].sort((a, b) => (a[key] < b[key] ? -1 : a[key] > b[key] ? 1 : 0));
}
```

**Why `K extends keyof T` and not just `key: keyof T`?**

`key: keyof T` accepts any key, but the return type can only be
`T[keyof T]`, the union of *all* property types (`number | string`).
A separate `K` captures *which* key was passed, so `T[K]` is that one
property's type. That's the "relationship between parameters" generics express.

**`keyof` on unions and `string` keys**

`keyof` of an object with an index signature (`Record<string, number>`)
is `string | number` (numeric keys are allowed too), a common surprise.
And `Object.keys(obj)` returns `string[]`, not `(keyof T)[]`, because at
runtime an object can have more keys than its type admits. Exercise 19 covers
what to do about that.

**Where you'll use this**

Table column definitions (`{ key: keyof Row; label: string }[]`), sort
helpers, form field names, Redux-style selectors. Any API that takes a
property *name* should type it as `keyof` something.
</details>
