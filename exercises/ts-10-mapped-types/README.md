# 10 · Mapped types: build your own utilities

**Stage:** 3 · Type-level programming · **Level:** Advanced · **Topic:** Mapped types, modifiers, key remapping with `as` · **File:** `mapped.ts`

**Builds on:** utility types (9).  
**New here:** writing **mapped types** (`{ [K in keyof T]: … }`), the mechanism behind `Partial`, `Readonly` and `Record`, including adding/removing `?` and `readonly` and **renaming keys**.

A mapped type loops over keys and builds a new object type:

```ts
type Flags<T> = { [K in keyof T]: boolean };
Flags<{ name: string; age: number }>   // { name: boolean; age: boolean }
```

Modifiers: `?` and `readonly` can be added, or removed with `-`
(`-readonly`, `-?`). And `as` renames keys while mapping:

```ts
type Setters<T> = { [K in keyof T as `set${Capitalize<string & K>}`]: (value: T[K]) => void };
```

## Your task

`mapped.ts` declares six types as `unknown`. Implement each as a mapped type
(don't use the built-in `Partial`, `Readonly` or `Required`):

- **`MyPartial<T>`**: every property optional
- **`MyReadonly<T>`**: every property readonly
- **`Mutable<T>`**: removes `readonly` from every property
- **`Nullable<T>`**: every property's type also allows `null`
- **`Getters<T>`**: for each property `name`, a method `getName(): T['name']`
- **`PickByValue<T, V>`**: only the properties whose type is assignable to `V`

There's no runtime code in this one: it's all types.

## Check it

Press **▶ Run tests**, or `npm run check ts-10`.

<details><summary>Hint</summary>

```ts
type MyPartial<T> = { [K in keyof T]?: T[K] };
type Mutable<T> = { -readonly [K in keyof T]: T[K] };
type Getters<T> = { [K in keyof T as `get${Capitalize<string & K>}`]: () => T[K] };
type PickByValue<T, V> = { [K in keyof T as T[K] extends V ? K : never]: T[K] };
```
Mapping a key to `never` with `as` removes it.
</details>

<details><summary>Topics to read (official TypeScript docs)</summary>

- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Mapping modifiers](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html#mapping-modifiers)
- [Key remapping via `as`](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html#key-remapping-via-as)
- [Intrinsic string types (`Capitalize`)](https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html#intrinsic-string-manipulation-types)
</details>

<details><summary>Full explainer (spoilers)</summary>

**One solution**

```ts
export type MyPartial<T> = { [K in keyof T]?: T[K] };
export type MyReadonly<T> = { readonly [K in keyof T]: T[K] };
export type Mutable<T> = { -readonly [K in keyof T]: T[K] };
export type Nullable<T> = { [K in keyof T]: T[K] | null };
export type Getters<T> = { [K in keyof T as `get${Capitalize<string & K>}`]: () => T[K] };
export type PickByValue<T, V> = { [K in keyof T as T[K] extends V ? K : never]: T[K] };
```

**Reading `{ [K in keyof T]: T[K] }`**

"For each key `K` of `T`, a property `K` whose type is `T[K]`." That's an
identity copy; every utility is a twist on it. Because it iterates `keyof T`
(a *homomorphic* mapped type), it also preserves each property's existing `?`
and `readonly` modifiers unless you change them.

**`string & K`**

`keyof T` can include `number` and `symbol` keys, and `Capitalize` only
accepts strings. Intersecting with `string` keeps only the string keys.

**Filtering with `as … never`**

In the `as` clause, producing `never` drops the key. `PickByValue<User, string>`
keeps only string-valued fields, which is useful for "searchable fields" or
"sortable columns" types.

**Where you'll see this in React code**

Form libraries map a values type to an errors type
(`{ [K in keyof Values]?: string }`) and a touched type
(`{ [K in keyof Values]?: boolean }`). Event handler props are mapped from
event names (`on${Capitalize<E>}`). Day to day you'll *read* these far more
than you write them.
</details>
