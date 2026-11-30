# 2 · Object types: user records

**Stage:** 1 · TypeScript basics · **Level:** Warm-up · **Topic:** `type`, `interface`, optional & `readonly` · **File:** `users.ts`

**Builds on:** annotations (1).  
**New here:** describing the **shape of objects** with `type` / `interface`, optional properties (`?`), `readonly`, and nesting one type inside another.

Coming from PropTypes, or a JSDoc `@typedef`? `type` and `interface` are the
same idea, checked by the compiler everywhere the object goes.

```ts
interface Address { city: string }          // a named object shape
type User = {
  readonly id: number;                       // can't be reassigned
  nickname?: string;                         // may be missing → string | undefined
  address?: Address;                         // nested type
};
```

## Your task

`users.ts` has four untyped functions. Define and **export** two types, then
use them:

**`Address`**: `street`, `city` and `postcode`, all strings.

**`User`**:
- `id`: a number that **can't be reassigned** after creation
- `firstName`, `lastName`: strings
- `nickname`: an **optional** string
- `address`: an **optional** `Address`
- `createdAt`: a `Date`

Nothing else: an object with an extra property (say `age`) must be rejected.

Then type the functions:
- `fullName(user)` → `string`
- `displayCity(user)` → `string` (the city, or `'Unknown'` without an address)
- `withNickname(user, nickname)` → a **new** `User` (don't modify the original)
- `createUser(firstName, lastName)` → `User`

## Check it

Press **▶ Run tests**, or `npm run check ts-2`.

<details><summary>Hint</summary>

```ts
export interface Address { street: string; city: string; postcode: string }
export type User = {
  readonly id: number;
  firstName: string;
  …
  nickname?: string;
  address?: Address;
  createdAt: Date;
};
export function fullName(user: User): string { … }
```
</details>

<details><summary>Topics to read (official TypeScript docs)</summary>

- [Object Types](https://www.typescriptlang.org/docs/handbook/2/objects.html)
- [Optional properties](https://www.typescriptlang.org/docs/handbook/2/objects.html#optional-properties)
- [`readonly` properties](https://www.typescriptlang.org/docs/handbook/2/objects.html#readonly-properties)
- [Differences between type aliases and interfaces](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#differences-between-type-aliases-and-interfaces)
</details>

<details><summary>Full explainer (spoilers)</summary>

**`type` or `interface`?**

For object shapes they're interchangeable, and teams usually just pick one
convention. The differences that matter in practice:
- `interface` can be **extended** (`interface Admin extends User {}`) and
  **merged** (declaring it twice adds members; that's how libraries let you
  augment their types).
- `type` can name **anything**: unions (`'a' | 'b'`), tuples, function types,
  mapped and conditional types. You'll need `type` for most of this track.

**Optional (`?`) is not the same as `| undefined`**

`nickname?: string` means the property may be absent; reading it gives
`string | undefined`. `nickname: string | undefined` means it must be
*present*, even if its value is `undefined`. Use `?` for "may be missing".

**`readonly` is compile-time only**

`user.id = 2` is a type error, but nothing freezes the object at runtime. It
documents intent ("ids never change") and stops accidental writes.
`Readonly<User>` makes every property readonly at once.

**Excess property checks**

`const u: User = { …, age: 3 }` is an error because `age` isn't part of
`User`. TypeScript only does this check on **object literals**. A variable
holding an object with extra properties can still be passed where a `User`
is expected (structural typing: it has everything a `User` needs).

**Immutability in `withNickname`**

`{ ...user, nickname }` creates a new object, which is the pattern React state
updates rely on. The spread keeps the `User` type, so the return type checks
without a cast.
</details>
