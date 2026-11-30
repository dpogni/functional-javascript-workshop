# 19 · Code review: types that lie

**Stage:** 5 · Real-world TypeScript · **Level:** Advanced · **Topic:** `any`, `as`, `!`, `@ts-ignore`, `Object.keys` · **File:** `inventory.ts` · ★ Interview problem

**Builds on:** everything so far, and the React track's code-review stage.  
**New here:** reviewing TypeScript for the escape hatches that make code compile while hiding bugs, and replacing each with something the compiler can verify.

## The pull request

> **PR #712 · Inventory helpers**
>
> Utilities for the stock page: find a product, total stock value per
> category, restock, and parse the warehouse's CSV export. "Fixed all the
> TypeScript errors."

It compiles. That's the problem: several of the "fixes" just told the
compiler to stop checking.

## Your task

`inventory.ts` has **5 problems**. Review it first: add a `// REVIEW:`
comment above each one (what's wrong, why it matters, what to do instead).
Then fix it so that:

- there is **no** `any`, **no** `as` cast (except `as const`), **no** non-null
  `!`, and **no** `@ts-ignore` / `@ts-expect-error`
- **`findProduct(products, sku)`** returns `Product | undefined`, and callers
  must handle `undefined`
- **`stockValueByCategory(products)`** returns `Record<Category, number>`,
  including categories with no products (0), where `Category` is derived from
  `CATEGORIES`
- **`restock(products, sku, amount)`** returns a **new** array; an unknown SKU
  throws `Error('Unknown SKU: X')`
- **`parseCsvLine(line)`** returns a `Product`, or **`null`** for a malformed
  line or an unknown category (no crashes, no `NaN`s)

The model review is in the Full explainer.

## Check it

Press **▶ Run tests**, or `npm run check ts-19`.

<details><summary>Hint</summary>

Search for `any`, ` as `, `!`, `@ts-` and `Object.keys`. For each one, ask:
*what is the compiler being told that it couldn't verify?* Then make it
verifiable: return `T | undefined`, narrow, use a type guard
(`isCategory(value: string): value is Category`), or build the object with
every key up front.
</details>

<details><summary>Topics to read (official TypeScript docs)</summary>

- [Do's and Don'ts](https://www.typescriptlang.org/docs/handbook/declaration-files/do-s-and-don-ts.html)
- [Type assertions](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#type-assertions)
- [Non-null assertion operator](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#non-null-assertion-operator-postfix-)
- [`noUncheckedIndexedAccess`](https://www.typescriptlang.org/tsconfig/#noUncheckedIndexedAccess)
</details>

<details><summary>Full explainer (spoilers)</summary>

**Model review**

**1. `findProduct` returns `products.find(...)!`.** *Bug.*

> `// REVIEW: find returns undefined when nothing matches; the ! hides that,
> so callers crash on .price for an unknown SKU. Return Product | undefined
> and let callers handle it.`

**2. `stockValueByCategory` builds `{} as Record<Category, number>`.** *Bug.*

> `// REVIEW: The cast claims every category is present, but categories
> with no products are missing (undefined, not 0). Start from an object with
> every category set to 0, built from CATEGORIES.`

**3. `Object.keys(totals) as Category[]` / loops over `Object.keys`.** *Smell.*

> `// REVIEW: Object.keys returns string[] on purpose (objects can carry
> extra keys at runtime). Iterate the CATEGORIES array instead, which is
> typed.`

**4. `parseCsvLine` uses `any` and `as Category`.** *Bug.*

> `// REVIEW: Any category string is accepted ('Fruit ' with a space, 'toys'),
> and a missing price column becomes NaN. Validate: check the column count,
> narrow the category with an isCategory guard, check the numbers; return null
> for bad lines.`

**5. `// @ts-ignore` above the `restock` mutation.** *Bug.*

> `// REVIEW: The ignored error was telling you that products is
> readonly: this mutates the caller's array. Return a new array with map, and
> throw for an unknown SKU instead of silently doing nothing.`

**The pattern behind all five**

Each escape hatch (`any`, `as`, `!`, `@ts-ignore`) converts a *compile-time*
error into a *possible runtime* error. Sometimes that's right: a trust
boundary you've thought about, a test, a third-party type that's wrong.
In review, ask for a comment explaining why. Prefer `@ts-expect-error` over
`@ts-ignore` when you must: it fails once the underlying error is fixed, so it
can't silently outlive its reason.

**Tooling worth mentioning in an interview**

- `noUncheckedIndexedAccess` makes `array[i]` and `record[key]` include
  `undefined`, catching the class of bug in #2.
- ESLint's `@typescript-eslint/no-explicit-any`, `no-non-null-assertion`
  and `ban-ts-comment` flag these mechanically.
- `satisfies` (TS 4.9+) checks a value against a type without widening it:
  a safer alternative to many `as` casts on object literals.
</details>
