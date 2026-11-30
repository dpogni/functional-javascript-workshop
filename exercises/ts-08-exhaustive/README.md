# 8 · Exhaustive checks with never: payment methods

**Stage:** 2 · Generics & safe types · **Level:** Intermediate · **Topic:** `never`, exhaustiveness, `assertNever` · **File:** `payments.ts`

**Builds on:** discriminated unions (4).  
**New here:** using the **`never`** type to make the compiler tell you about every `switch` you forgot to update when a union grows.

Discriminated unions grow. Someone adds `{ method: 'crypto' }` to `Payment`,
and every `switch (payment.method)` with a `default:` branch silently does the
wrong thing for it.

The fix is to make `default` impossible to reach *by type*: after all known
cases, the value's type is `never` (no possible values), and passing it to a
function that only accepts `never` compiles. Add a new member, and it no
longer does.

```ts
function assertNever(value: never): never {
  throw new Error(`Unhandled case: ${JSON.stringify(value)}`);
}
```

## Your task

1. Add a fourth payment method to `Payment`:
   `{ method: 'crypto'; wallet: string }`.
2. Export **`assertNever(value: never): never`**, which throws an `Error`.
3. Rewrite **`describePayment`** and **`feePercent`** so that the `default`
   branch calls `assertNever(payment)` instead of returning a fallback.
   Handle crypto: `describePayment` → `Crypto wallet 0xab12…` (the first six
   characters, then `…`), `feePercent` → `1.5`.

After this, adding a fifth method anywhere without updating both functions
would be a compile error.

## Check it

Press **▶ Run tests**, or `npm run check ts-8`.

<details><summary>Hint</summary>

```ts
switch (payment.method) {
  case 'card': …
  case 'crypto': return `Crypto wallet ${payment.wallet.slice(0, 6)}…`;
  default:
    return assertNever(payment);   // payment is `never` here, if every case is handled
}
```
</details>

<details><summary>Topics to read (official TypeScript docs)</summary>

- [The `never` type](https://www.typescriptlang.org/docs/handbook/2/narrowing.html#the-never-type)
- [Exhaustiveness checking](https://www.typescriptlang.org/docs/handbook/2/narrowing.html#exhaustiveness-checking)
- [Discriminated unions](https://www.typescriptlang.org/docs/handbook/2/narrowing.html#discriminated-unions)
</details>

<details><summary>Full explainer (spoilers)</summary>

**Why it works**

In `switch (payment.method)`, each `case` removes a member from `payment`'s
type. After `card`, `paypal`, `bank` and `crypto`, nothing is left, so in
`default` the type is `never`. `assertNever(payment)` compiles because `never`
is assignable to `never`.

Add `{ method: 'cash' }` and forget a case: in `default`, `payment` is now
`{ method: 'cash' }`, which isn't assignable to `never`. That's a compile
error pointing at the exact `switch` that needs updating.

**Two equivalent spellings**

```ts
default: return assertNever(payment);           // also throws if bad data sneaks in at runtime
default: { const _exhaustive: never = payment; throw new Error(); }
```
`satisfies never` works too: `default: throw new Error(payment satisfies never)`.

**Why `never` as the return type?**

It tells TypeScript the function never returns normally, so
`return assertNever(x)` satisfies any return type (`string`, `number`, ...).

**Where it matters in React**

Reducers (`switch (action.type)`), rendering by status
(`'idle' | 'loading' | 'error' | 'success'`), feature flags. In a code review,
a `default:` that quietly returns something for a union-typed switch is worth
a comment.
</details>
