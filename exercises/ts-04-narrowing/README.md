# 4 · Narrowing & discriminated unions: shapes

**Stage:** 1 · TypeScript basics · **Level:** Beginner · **Topic:** `typeof`, `instanceof`, `in`, discriminated unions · **File:** `shapes.ts`

**Builds on:** unions (3).  
**New here:** **narrowing**: TypeScript follows your `if`s and `switch`es and knows which member of a union you have. And **discriminated unions**, the single most useful pattern in typed React code.

One "loose" type with lots of optional fields forces you to check (or `!`)
every field everywhere:

```ts
type Shape = { kind: string; radius?: number; width?: number };   // 😬 width might be missing
```

A **discriminated union** says exactly which fields come with which kind,
and checking `kind` narrows to that member:

```ts
type Shape =
  | { kind: 'circle'; radius: number }
  | { kind: 'rect'; width: number; height: number };

if (shape.kind === 'circle') shape.radius;   // ✓ TypeScript knows it's the circle
```

## Your task

`shapes.ts` doesn't compile: the loose `Shape` type makes every measurement
"possibly undefined".

1. Replace `Shape` with a **discriminated union** (keep the name, keep it
   exported) of exactly three members:
   - `{ kind: 'circle'; radius: number }`
   - `{ kind: 'rect'; width: number; height: number }`
   - `{ kind: 'triangle'; base: number; height: number }`
2. Make `area(shape)` compile **without** `!`, `as` or `any`: narrow on `kind`.
3. Type `describeValue(value)`. It accepts `string | number | Date | null` and
   uses `typeof`, `instanceof` and a `null` check to return:
   `text "hi"`, `number 3.14` (two decimals), `date 2024-01-02`, or `nothing`.

## Check it

Press **▶ Run tests**, or `npm run check ts-4`.

<details><summary>Hint</summary>

`switch (shape.kind) { case 'circle': return Math.PI * shape.radius ** 2; … }`.
Inside each `case`, TypeScript has already narrowed `shape`.

For `describeValue`: `typeof value === 'string'`, `typeof value === 'number'`,
`value instanceof Date`, and whatever is left is `null`.
</details>

<details><summary>Topics to read (official TypeScript docs)</summary>

- [Narrowing](https://www.typescriptlang.org/docs/handbook/2/narrowing.html)
- [Discriminated unions](https://www.typescriptlang.org/docs/handbook/2/narrowing.html#discriminated-unions)
- [`instanceof` narrowing](https://www.typescriptlang.org/docs/handbook/2/narrowing.html#instanceof-narrowing)
- [The `in` operator](https://www.typescriptlang.org/docs/handbook/2/narrowing.html#the-in-operator-narrowing)
</details>

<details><summary>Full explainer (spoilers)</summary>

**One solution**

```ts
export type Shape =
  | { kind: 'circle'; radius: number }
  | { kind: 'rect'; width: number; height: number }
  | { kind: 'triangle'; base: number; height: number };

export function area(shape: Shape): number {
  switch (shape.kind) {
    case 'circle': return Math.PI * shape.radius ** 2;
    case 'rect': return shape.width * shape.height;
    case 'triangle': return (shape.base * shape.height) / 2;
  }
}
```

**Make illegal states unrepresentable**

With the loose type, `{ kind: 'circle', width: 2 }` was valid. Now it's a
compile error. The type describes exactly the data that can exist, so code
that handles it needs no defensive checks. This is the same idea as the
reducer state machines in the React track, and it's how you should type
React props that come in "modes" (a `Button` that's either a link with
`href` or a button with `onClick`).

**Narrowing tools**

| Check | Narrows |
| --- | --- |
| `typeof x === 'string'` | primitives: string, number, boolean, bigint, symbol, undefined, function |
| `x instanceof Date` | class instances |
| `x === null`, `x != null` | null / undefined |
| `'radius' in shape` | objects that have that property |
| `shape.kind === 'circle'` | discriminated unions (the best one) |
| a custom `isX(value): value is X` | anything (exercise 7) |

Note `typeof null === 'object'`. That classic JavaScript wart is why `null`
needs its own check.

**Why the `switch` needs no `default`**

TypeScript sees that the three cases cover every member, so the function
can't fall through, and the `number` return type is satisfied. Exercise 8
turns this into a guarantee that *new* members get handled too.

**Why not `shape.radius!`?**

`!` tells the compiler "trust me, it's not undefined". It compiles, and then
crashes at runtime the day you're wrong. Narrowing proves it instead.
</details>
