# 9 · Utility types: user profile API

**Stage:** 3 · Type-level programming · **Level:** Intermediate · **Topic:** `Partial`, `Pick`, `Omit`, `Record`, `Readonly`, `ReturnType` · **File:** `profile.ts`

**Builds on:** object types (2), `keyof` (6).  
**New here:** deriving types **from other types** with the built-in utility types, so one source of truth (`User`) drives the create, update and public shapes.

Real apps need several variations of the same record: the full `User` from the
database, the `PublicUser` you send to the browser (no password), the
`NewUser` a signup form produces (no `id` yet), a `UserPatch` for updates
(every field optional). Writing them out by hand means four places to edit
when a field is added, and they drift.

| Utility | Gives you |
| --- | --- |
| `Partial<T>` | every property optional |
| `Required<T>` | every property required |
| `Readonly<T>` | every property readonly |
| `Pick<T, 'a' \| 'b'>` | only those properties |
| `Omit<T, 'a' \| 'b'>` | all but those properties |
| `Record<K, V>` | an object with keys `K`, values `V` |
| `ReturnType<F>`, `Parameters<F>` | a function's return / parameter types |

## Your task

`User` is given. Define these **derived** types (export them), using utility
types rather than writing the fields out again:

- **`PublicUser`**: `User` without `password`
- **`NewUser`**: `User` without `id` and `createdAt` (the server sets those)
- **`UserPatch`**: like `NewUser`, but every field optional
- **`RoleLabels`**: an object with one `string` label per role
  (`admin`, `member`, `guest`, taken from `User['role']`)
- **`FrozenUser`**: `User` with every property readonly
- **`Session`**: whatever `createSession` returns. Derive it from the
  function, don't write it out.

Then type the functions with them: `toPublic(user)` → `PublicUser` (it must
really drop `password` at runtime), `applyPatch(user, patch)` → a new `User`,
and `ROLE_LABELS` as a `RoleLabels`.

## Check it

Press **▶ Run tests**, or `npm run check ts-9`.

<details><summary>Hint</summary>

```ts
export type PublicUser = Omit<User, 'password'>;
export type UserPatch = Partial<NewUser>;
export type RoleLabels = Record<User['role'], string>;
export type Session = ReturnType<typeof createSession>;
```
For `toPublic`, destructure the password away: `const { password, ...rest } = user;`.
</details>

<details><summary>Topics to read (official TypeScript docs)</summary>

- [Utility Types](https://www.typescriptlang.org/docs/handbook/utility-types.html)
- [`typeof` type operator](https://www.typescriptlang.org/docs/handbook/2/typeof-types.html)
- [Indexed Access Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
</details>

<details><summary>Full explainer (spoilers)</summary>

**One solution**

```ts
export type PublicUser = Omit<User, 'password'>;
export type NewUser = Omit<User, 'id' | 'createdAt'>;
export type UserPatch = Partial<NewUser>;
export type RoleLabels = Record<User['role'], string>;
export type FrozenUser = Readonly<User>;
export type Session = ReturnType<typeof createSession>;
```

**Derive, don't duplicate**

Add `avatarUrl` to `User` and `PublicUser`, `NewUser` and `UserPatch` all
get it automatically. Rename `role`'s values and `RoleLabels` forces
`ROLE_LABELS` to be updated. Type errors show up where the data is used, not
weeks later.

**Types from values: `typeof` and `ReturnType`**

`Session = ReturnType<typeof createSession>` keeps the function as the source
of truth. It's common for things you don't own the types of: an SDK client's
return value, a config object, a Redux store's state
(`ReturnType<typeof store.getState>`).

**`Omit` is not checked against the keys**

`Omit<User, 'pasword'>` (typo) compiles and omits nothing: `Omit`'s key
parameter is any string. `Pick` *is* checked (`K extends keyof T`). Some
teams define a strict `StrictOmit<T, K extends keyof T>` for this reason.

**Types don't change runtime values**

`toPublic(user): PublicUser` would compile even if it returned `user`
unchanged, password and all, because an object with *extra* properties is
assignable to `PublicUser`. The runtime code must actually remove the field.
Types describe; they don't enforce.
</details>
