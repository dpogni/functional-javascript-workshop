# 3 · Unions & literal types: order status

**Stage:** 1 · TypeScript basics · **Level:** Warm-up · **Topic:** Literal unions, `as const`, tuples · **File:** `orders.ts`

**Builds on:** object types (2).  
**New here:** **literal types** (`'paid'` instead of `string`), **unions** of them, deriving a union from an array with `as const`, and **tuples**.

`status: string` accepts `'payed'` (typo) and `'banana'`. A union of literal
types accepts exactly the values that exist, and your editor autocompletes them:

```ts
type Status = 'pending' | 'paid' | 'shipped';
```

When the values also exist at runtime (to render a dropdown, say), define
them once and derive the type from them:

```ts
const STATUSES = ['pending', 'paid', 'shipped'] as const;   // readonly ['pending', 'paid', 'shipped']
type Status = (typeof STATUSES)[number];                      // 'pending' | 'paid' | 'shipped'
```

## Your task

`orders.ts` uses plain strings everywhere. Tighten it:

- **`STATUSES`**: keep the array, but make TypeScript keep its exact values
  (its type must be `readonly ['pending', 'paid', 'shipped', 'delivered', 'cancelled']`).
- **`OrderStatus`** (export it): the union of those five values, **derived
  from `STATUSES`** so the list is written only once.
- **`canCancel(status)`** and **`nextStatus(status)`** take an `OrderStatus`.
  `nextStatus` returns `OrderStatus | null`.
- **`parseLine(line)`** takes a string like `'SKU-1:3'` and returns a
  **tuple** `[string, number]`.
- **`Order`** (export it): `{ id: string; status: OrderStatus; lines: [string, number][] }`.
- **`summarize(order)`** takes an `Order` and returns a string.

## Check it

Press **▶ Run tests**, or `npm run check ts-3`.

<details><summary>Hint</summary>

```ts
export const STATUSES = ['pending', …] as const;
export type OrderStatus = (typeof STATUSES)[number];
export function parseLine(line: string): [string, number] { … }
```
`typeof STATUSES` is the array's type; indexing it with `[number]` gives the
type of any element.
</details>

<details><summary>Topics to read (official TypeScript docs)</summary>

- [Literal Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#literal-types)
- [Union Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types)
- [`as const` (const assertions)](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-3-4.html#const-assertions)
- [Tuple Types](https://www.typescriptlang.org/docs/handbook/2/objects.html#tuple-types)
- [Indexed Access Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
</details>

<details><summary>Full explainer (spoilers)</summary>

**Why `as const`?**

Without it, `['pending', 'paid']` is inferred as `string[]`: TypeScript
*widens* literals because arrays are usually mutated. `as const` says "this
will never change", so it infers the narrowest type: a readonly tuple of the
exact strings. Then `(typeof STATUSES)[number]` turns that tuple into a union.

One source of truth means adding a status is one edit: the array (for the
UI) and the type (for the compiler) can't drift apart.

**Unions vs `enum`**

Many codebases avoid `enum` in favour of literal unions: unions are plain
strings at runtime (nothing to import, JSON-friendly), they work with `as const`
arrays, and they don't generate extra JavaScript. You'll still meet `enum` in
older code; treat `enum Status { Paid = 'paid' }` as "a union with a
namespace".

**Tuples**

`[string, number]` is an array of exactly two elements with known types per
position, which is perfect for small fixed groupings like `'SKU-1:3'` →
`['SKU-1', 3]`. React's `useState` returns one. You can label positions for
readability: `[sku: string, qty: number]`. Labels don't change the type.
For more than two or three fields, use an object: names beat positions.

**Return type `OrderStatus | null`**

Writing it makes TypeScript check each `return` in `nextStatus` against the
union. A typo like `return 'shiped'` becomes an error on that line.
</details>
