# 11 · Conditional types & infer

**Stage:** 3 · Type-level programming · **Level:** Advanced · **Topic:** `T extends U ? X : Y`, `infer`, distribution · **File:** `conditional.ts`

**Builds on:** mapped types (10).  
**New here:** **conditional types** (if/else for types), extracting parts of a type with **`infer`**, and how conditionals **distribute** over unions.

```ts
type IsString<T> = T extends string ? true : false;
type ElementType<T> = T extends readonly (infer U)[] ? U : never;   // "if T is an array of something, call it U"
ElementType<string[]>   // string
```

This is how `ReturnType`, `Awaited`, `Parameters` and `NonNullable` are
built, and how library types pull a props type out of a component
(`ComponentProps<typeof Button>`).

## Your task

Implement each type in `conditional.ts` (without using the built-in
`ReturnType`, `Parameters` or `Awaited`):

- **`IsString<T>`**: `true` if `T` is a string type, else `false`
- **`ElementType<T>`**: the element type of an array (readonly arrays too),
  `never` for non-arrays
- **`MyAwaited<T>`**: unwraps promises, **recursively**:
  `MyAwaited<Promise<Promise<number>>>` is `number`; non-promises stay as they are
- **`MyReturnType<F>`**: a function type's return type
- **`FirstArg<F>`**: the type of a function's first parameter (`never` if it has none)
- **`ToArray<T>`**: wraps in an array, **distributing over unions**:
  `ToArray<string | number>` is `string[] | number[]`
- **`ToArrayTogether<T>`**: the same **without** distributing:
  `ToArrayTogether<string | number>` is `(string | number)[]`

## Check it

Press **▶ Run tests**, or `npm run check ts-11`.

<details><summary>Hint</summary>

```ts
type MyAwaited<T> = T extends Promise<infer U> ? MyAwaited<U> : T;
type MyReturnType<F> = F extends (...args: any[]) => infer R ? R : never;
type FirstArg<F> = F extends (...args: infer P) => any ? (P extends [infer A, ...unknown[]] ? A : never) : never;
type ToArray<T> = T extends unknown ? T[] : never;          // distributes
type ToArrayTogether<T> = [T] extends [unknown] ? T[] : never;   // [] stops distribution
```
(`any` inside a function-type *pattern* is the standard idiom; it never leaks out.)
</details>

<details><summary>Topics to read (official TypeScript docs)</summary>

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Distributive conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#distributive-conditional-types)
</details>

<details><summary>Full explainer (spoilers)</summary>

**One solution**

```ts
export type IsString<T> = T extends string ? true : false;
export type ElementType<T> = T extends readonly (infer U)[] ? U : never;
export type MyAwaited<T> = T extends Promise<infer U> ? MyAwaited<U> : T;
export type MyReturnType<F> = F extends (...args: any[]) => infer R ? R : never;
export type FirstArg<F> = F extends (...args: infer P) => any ? (P extends [infer A, ...unknown[]] ? A : never) : never;
export type ToArray<T> = T extends unknown ? T[] : never;
export type ToArrayTogether<T> = [T] extends [unknown] ? T[] : never;
```

**`infer` is pattern matching**

`F extends (...args: any[]) => infer R ? R : never` reads: "if `F` matches
the shape *function returning something*, call that something `R`". Anything
you can write as a type pattern (an array of X, a Promise of X, a tuple
starting with X) can be matched.

**Why `FirstArg` matches the parameter tuple**

The tempting `F extends (first: infer A, ...rest: any[]) => any ? A : never`
gives `unknown` for `() => void`, not `never`: a function with *fewer*
parameters is assignable to one with more, so the pattern matches and `A`
has nothing to infer from. Inferring the whole parameter list (`infer P`) and
then matching `P extends [infer A, ...unknown[]]` checks that there really
is a first parameter.

**Distribution, the surprising part**

When the checked type is a *naked* type parameter and you pass a union, the
conditional runs once per member: `ToArray<string | number>` becomes
`ToArray<string> | ToArray<number>`. That's usually what you want
(`NonNullable<string | null>` → `string` works this way). Wrapping both sides
in a tuple, `[T] extends [unknown]`, turns it off.

One consequence: `IsString<string | number>` is `boolean` (`true | false`),
and `IsString<never>` is `never` (a union of zero members).

**`readonly (infer U)[]`**

Matching against the readonly array type accepts both mutable and readonly
arrays, since every mutable array is assignable to the readonly form.

**Recursion**

`MyAwaited` calls itself until it's no longer a Promise. Recursive conditional
types are fine in moderation; the built-in `Awaited` also handles
"thenables" (objects with a `then` method).
</details>
