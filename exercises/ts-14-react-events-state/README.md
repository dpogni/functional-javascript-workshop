# 14 · Typing state & events: signup form

**Stage:** 4 · TypeScript with React · **Level:** Intermediate · **Topic:** `useState<T>`, event types, callback props · **File:** `SignupForm.tsx`

**Builds on:** props (13), type guards (7).  
**New here:** typing **state** when inference isn't enough (`useState<string | null>(null)`), **event handlers** (`ChangeEvent<HTMLInputElement>`, `FormEvent<HTMLFormElement>`), and **callback props**.

Most `useState` calls need no annotation: `useState('')` is a `string`.
Inference fails when the initial value doesn't show every possible type:

```tsx
const [error, setError] = useState(null);                  // type is null forever 😬
const [error, setError] = useState<string | null>(null);   // ✓
```

Inline handlers are typed from the JSX (`onChange={(e) => …}` just works).
Handlers declared *separately* need their event type:

```tsx
function handleChange(e: ChangeEvent<HTMLInputElement>) { … }
```

## Your task

`SignupForm.tsx` doesn't compile. Type it (no `any`, no `as` casts):

- Export **`Plan`** = `'free' | 'pro' | 'team'`, derived from the `PLANS` array.
- Export **`isPlan(value: string): value is Plan`**, used to read the `<select>`
  safely (its value is a plain `string`).
- Export **`SignupData`** = `{ email: string; plan: Plan; seats: number }`.
- Export **`SignupFormProps`**: an optional `initialPlan` (a `Plan`) and a
  required `onSubmit` that receives a `SignupData`.
- Type the state: `error` is a `string` or `null`.
- Type the four handlers with React's event types.

Behaviour (already written): email must contain `@`, otherwise show
`Enter a valid email` in a `role="alert"` and don't submit; seats only count
on the team plan (otherwise 1).

## Check it

Press **▶ Run tests**, or `npm run check ts-14`.

<details><summary>Hint</summary>

```tsx
export const PLANS = ['free', 'pro', 'team'] as const;
export type Plan = (typeof PLANS)[number];
export function isPlan(value: string): value is Plan {
  return PLANS.some((p) => p === value);
}
const [error, setError] = useState<string | null>(null);
function handleSubmit(e: FormEvent<HTMLFormElement>) { … }
function handlePlanChange(e: ChangeEvent<HTMLSelectElement>) {
  if (isPlan(e.target.value)) setPlan(e.target.value);
}
```
`PLANS.includes(value)` doesn't compile (it expects a `Plan`), which is why
`some` with `===` is used.
</details>

<details><summary>Topics to read (official TypeScript / React docs)</summary>

- [React: Using TypeScript (hooks and DOM events)](https://react.dev/learn/typescript#typing-dom-events)
- [React: typing `useState`](https://react.dev/learn/typescript#typing-usestate)
- [Cheatsheet: Forms and Events](https://react-typescript-cheatsheet.netlify.app/docs/basic/getting-started/forms_and_events)
- [Using type predicates](https://www.typescriptlang.org/docs/handbook/2/narrowing.html#using-type-predicates)
</details>

<details><summary>Full explainer (spoilers)</summary>

**Event types cheat sheet**

| Handler | Type |
| --- | --- |
| `<input onChange>` | `ChangeEvent<HTMLInputElement>` |
| `<select onChange>` | `ChangeEvent<HTMLSelectElement>` |
| `<form onSubmit>` | `FormEvent<HTMLFormElement>` |
| `<button onClick>` | `MouseEvent<HTMLButtonElement>` |
| `onKeyDown` | `KeyboardEvent<HTMLInputElement>` |

The trick for finding them: write the handler inline once, hover `e` in your
editor, and copy the type. Or type the handler itself:
`const handleChange: ChangeEventHandler<HTMLInputElement> = (e) => …`.

**`e.target` vs `e.currentTarget`**

`currentTarget` is the element the handler is attached to, typed precisely.
`target` is whatever was actually clicked, possibly a child. For `onChange`
on an input they're the same element, and React types `target` as the input
for change events.

**Reading a `<select>` safely**

`e.target.value` is `string`. `setPlan(e.target.value as Plan)` compiles and
lies whenever the options and the type drift apart. The guard `isPlan` costs
one line and makes the narrowing real. Deriving `Plan` from `PLANS` (the same
array that renders the `<option>`s) closes the loop.

**Callback props**

`onSubmit: (data: SignupData) => void`. Use `void` as the return type for
callbacks whose result you ignore: it accepts functions that return anything
(`onSubmit={setData}` is fine even though `setData` returns `undefined`).

**State with a union instead of several booleans**

For anything beyond a single error message, prefer
`useState<{ status: 'idle' } | { status: 'error'; message: string }>` over
separate `isError` / `message` states: impossible combinations can't occur
(exercise 4's discriminated unions, applied to state).
</details>
