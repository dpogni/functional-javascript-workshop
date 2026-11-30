# 12 · Template literal types: typed routes

**Stage:** 3 · Type-level programming · **Level:** Advanced · **Topic:** Template literal types, recursive string parsing · **File:** `templates.ts`

**Builds on:** conditional types & `infer` (11).  
**New here:** **template literal types**: string types built and *parsed* at compile time, as used by typed routers (`/users/:id` → `{ id: string }`), CSS-in-TS libraries and event-name helpers.

Template literal types work like template strings, but for types:

```ts
type Size = 'sm' | 'lg';
type ClassName = `btn-${Size}`;               // 'btn-sm' | 'btn-lg'
type Px = `${number}px`;                       // '10px', '1.5px', … (any number)
```

Combined with `infer`, they can take strings apart:

```ts
type After<S> = S extends `${string}:${infer Rest}` ? Rest : never;
After<'user:42'>   // '42'
```

## Your task

In `templates.ts`:

- **`HandlerName<E>`**: `'click'` → `'onClick'` (works on unions:
  `'focus' | 'blur'` → `'onFocus' | 'onBlur'`)
- **`CssLength`**: any string like `'12px'`, `'1.5rem'` or `'50%'`
  (a number followed by `px`, `rem` or `%`). `'12'` and `'12em'` are rejected.
- **`CamelCase<S>`**: kebab-case to camelCase, recursively:
  `'background-color'` → `'backgroundColor'`, `'border-top-left-radius'` →
  `'borderTopLeftRadius'`
- **`RouteParams<P>`**: an object with a `string` property for each `:param`
  in a path: `'/users/:id/posts/:postId'` → `{ id: string; postId: string }`;
  a path with no params → `{}`
- **`buildPath(path, params)`**: fills the params in at runtime, with `params`
  typed as `RouteParams<typeof path>` so a missing or misspelled param is a
  compile error

## Check it

Press **▶ Run tests**, or `npm run check ts-12`.

<details><summary>Hint</summary>

```ts
type CamelCase<S extends string> =
  S extends `${infer Head}-${infer Tail}` ? `${Head}${CamelCase<Capitalize<Tail>>}` : S;

type ParamNames<P extends string> =
  P extends `${string}:${infer Param}/${infer Rest}` ? Param | ParamNames<`/${Rest}`>
  : P extends `${string}:${infer Param}` ? Param
  : never;
type RouteParams<P extends string> = { [K in ParamNames<P>]: string };
```
</details>

<details><summary>Topics to read (official TypeScript docs)</summary>

- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html)
- [Intrinsic string manipulation types](https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html#intrinsic-string-manipulation-types)
- [Inferring within conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
</details>

<details><summary>Full explainer (spoilers)</summary>

**One solution**

```ts
export type HandlerName<E extends string> = `on${Capitalize<E>}`;
export type CssLength = `${number}${'px' | 'rem' | '%'}`;
export type CamelCase<S extends string> =
  S extends `${infer Head}-${infer Tail}` ? `${Head}${CamelCase<Capitalize<Tail>>}` : S;
type ParamNames<P extends string> =
  P extends `${string}:${infer Param}/${infer Rest}` ? Param | ParamNames<`/${Rest}`>
  : P extends `${string}:${infer Param}` ? Param : never;
export type RouteParams<P extends string> = { [K in ParamNames<P>]: string };

export function buildPath<P extends string>(path: P, params: RouteParams<P>): string {
  return path.replace(/:(\w+)/g, (_, name: string) => encodeURIComponent((params as Record<string, string>)[name]));
}
```

**How `RouteParams` parses**

For `'/users/:id/posts/:postId'`, the first branch matches
`${string}:${Param}/${Rest}` with `Param = 'id'` and `Rest = 'posts/:postId'`,
then recurses on `'/posts/:postId'`. That one has no `/` after the param, so
the second branch gives `'postId'`. Result: `'id' | 'postId'`, mapped to an
object of strings.

`infer` in template positions is *lazy*: `${infer Head}-${infer Tail}` makes
`Head` the shortest match (everything before the **first** `-`). That's what
makes left-to-right parsing work.

**Generic functions that infer from string literals**

`buildPath('/users/:id', { id: '42' })`: `P` is inferred as the literal
`'/users/:id'` (not `string`), because the parameter type *is* `P`.
Constraining it with `extends string` keeps the literal. That's how typed
routers (TanStack Router, typed Next.js routes) give you autocompletion
for params.

The `as Record<string, string>` inside `buildPath` is a pragmatic
assertion: the type *is* a record of strings, but TypeScript can't prove
that `name` is one of `P`'s keys at that point. Casts inside a small,
well-typed helper are fine; it's casts at call sites that hurt.

**Use with restraint**

These are powerful and fun, and they slow the compiler down and produce
cryptic errors when overused. In app code, the common uses are
`on${Capitalize<E>}` handler names, unions of class names, and typed routes.
</details>
