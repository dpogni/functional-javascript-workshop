# 1 · Annotations: pricing helpers

**Stage:** 1 · TypeScript basics · **Level:** Warm-up · **Topic:** Type annotations, inference, `strict` · **File:** `pricing.ts`

**Builds on:** JavaScript you already write every day.  
**New here:** adding types to parameters and return values, and what
`strict` mode (and its `noImplicitAny` rule) asks of you.

## How TypeScript exercises are graded

Each exercise is checked two ways:

1. **Your file must compile** under `strict` mode with no type errors.
2. **Type tests** use your code the way a teammate would, and check the types
   TypeScript sees. They compare types *exactly*, so `any` doesn't pass.

Runtime tests also check that the code still works. Failures read like
`line 3 \`formatPrice('1999');\`: expected a type error on the next line, but it compiled`,
which means your types accept something they should reject.

## Your task

`pricing.ts` works, but under `strict` every parameter is an error:
*"Parameter 'amount' implicitly has an 'any' type"*. Annotate it:

- `addTax(amount)`: takes a `number`, returns a `number`
- `formatPrice(cents, currency = 'USD')`: `cents` is a `number`, `currency` an
  optional `string`; returns a `string`
- `totalCents(items)`: takes an array of objects with a numeric `price` and
  `qty`; returns a `number`
- `parseQuantity(input)`: takes a `string`; returns a `number`, or `null` when
  the input isn't a positive whole number. The return type must be exactly
  `number | null`

Don't change the logic.

## Check it

Press **▶ Run tests**, or `npm run check ts-1`.

<details><summary>Hint</summary>

```ts
function addTax(amount: number): number { … }
function formatPrice(cents: number, currency = 'USD'): string { … }   // the default already makes it optional
function totalCents(items: { price: number; qty: number }[]): number { … }
function parseQuantity(input: string): number | null { … }
```
</details>

<details><summary>Topics to read (official TypeScript docs)</summary>

- [The Basics](https://www.typescriptlang.org/docs/handbook/2/basic-types.html)
- [Everyday Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
- [More on Functions: optional parameters](https://www.typescriptlang.org/docs/handbook/2/functions.html#optional-parameters)
- [`strict` and `noImplicitAny`](https://www.typescriptlang.org/tsconfig/#strict)
</details>

<details><summary>Full explainer (spoilers)</summary>

**Where annotations are needed, and where inference is enough**

- **Parameters: always.** TypeScript can't guess what callers will pass. Without
  an annotation, under `strict` the parameter is an implicit `any`, which is an
  error. With `strict` off it silently turns off checking for that value.
- **Defaults imply the type and optionality.** `currency = 'USD'` already makes
  `currency` an optional `string`. Writing `currency: string = 'USD'` is fine too.
- **Return types: optional, but useful on exported functions.** TypeScript infers
  `number | null` for `parseQuantity` by itself. Writing it down turns it into a
  contract: if someone later adds `return undefined`, the error points at that
  line instead of at every caller.
- **Locals: let inference work.** `const n = Number(input)` is a `number`
  already. Annotating every variable is noise; most TS codebases don't.

**Inline object types**

`{ price: number; qty: number }[]` is an anonymous object type. As soon as it's
used in more than one place, name it with `type` or `interface` (next exercise).

**`strict` is a family of flags**

`strict: true` turns on `noImplicitAny`, `strictNullChecks` (so `null` is not a
`number`, which is why `number | null` matters), `strictFunctionTypes` and
others. Every serious codebase enables it; if you join one that doesn't,
turning it on is usually on the roadmap.

**Why the tests compare exact types**

`const q: number | null = parseQuantity('3')` would also pass if
`parseQuantity` returned `any`, because `any` is assignable to everything. The
`Equal<A, B>` check is strict: `any` isn't equal to `number | null`. In real
code the same principle applies: an `any` that leaks out of one function
switches off type checking wherever its value goes.
</details>
