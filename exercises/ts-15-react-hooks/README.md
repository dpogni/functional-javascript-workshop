# 15 · Typing custom hooks

**Stage:** 4 · TypeScript with React · **Level:** Intermediate · **Topic:** Generic hooks, `as const` tuples, `RefObject`, `SetStateAction` · **File:** `hooks.ts`

**Builds on:** generics (5), state typing (14).  
**New here:** typing **custom hooks**: returning a tuple (not an array), generic hooks whose type comes from their argument, and typed refs.

Two classic hook-typing bugs:

```ts
function useToggle() { …; return [on, toggle]; }
const [on, toggle] = useToggle();   // on: boolean | (() => void)  😬  (an array, not a tuple)
```

and a generic hook that loses its type:

```ts
function useLocalStorage(key: string, initial: any) { … }   // every caller gets any
```

## Your task

Type the four hooks in `hooks.ts` (no `any`):

- **`useToggle(initial = false)`** returns exactly
  `readonly [boolean, () => void]`.
- **`useLocalStorage(key, initialValue)`** is generic: the value type comes
  from `initialValue`. It returns `[value, setValue]`, where `setValue` accepts
  a value **or** an updater function, exactly like `useState`'s setter. Use
  React's `Dispatch<SetStateAction<T>>` type.
- **`useAutoFocus<T extends HTMLElement>()`** returns a ref for an element of
  type `T` (`RefObject<T | null>`), and focuses that element on mount.
- **`usePrevious(value)`** is generic: returns the previous render's value,
  `T | undefined`.

## Check it

Press **▶ Run tests**, or `npm run check ts-15`.

<details><summary>Hint</summary>

```ts
return [on, toggle] as const;

export function useLocalStorage<T>(key: string, initialValue: T): [T, Dispatch<SetStateAction<T>>]

export function useAutoFocus<T extends HTMLElement>(): RefObject<T | null> {
  const ref = useRef<T>(null);
  …
}
```
Reading storage gives `unknown` data (it's `JSON.parse`): returning it as
`T` is a trust boundary. Mark it with a comment, or validate it.
</details>

<details><summary>Topics to read (official TypeScript / React docs)</summary>

- [React: Using TypeScript (`useState`, `useRef`)](https://react.dev/learn/typescript#typescript-with-react-components)
- [Cheatsheet: Custom hooks](https://react-typescript-cheatsheet.netlify.app/docs/basic/getting-started/hooks#custom-hooks)
- [Cheatsheet: `useRef`](https://react-typescript-cheatsheet.netlify.app/docs/basic/getting-started/hooks#useref)
- [`as const` (const assertions)](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-3-4.html#const-assertions)
</details>

<details><summary>Full explainer (spoilers)</summary>

**Tuples need `as const` (or an explicit return type)**

`[on, toggle]` is inferred as `(boolean | (() => void))[]`, since TypeScript
assumes an array literal will be an array. `as const` makes it a readonly tuple
`readonly [boolean, () => void]`, so destructuring gives each position its own
type. Alternatively, annotate the return type. (Returning an *object* avoids
the issue entirely, and is better when there are more than two values.)

**Generic hooks infer from their arguments**

`useLocalStorage('theme', 'light')` infers `T = string`.
`useLocalStorage<'light' | 'dark'>('theme', 'light')` narrows it: callers pass
the type argument when the initial value alone is too wide.
`Dispatch<SetStateAction<T>>` is exactly `useState`'s setter type, so it
accepts `setValue('dark')` and `setValue((prev) => …)`.

**Refs**

`useRef<HTMLInputElement>(null)` returns `RefObject<HTMLInputElement | null>`
in React 19 (the `| null` is explicit now), which is what `ref={…}` on an
`<input>` expects. A generic `T extends HTMLElement` lets one hook serve
inputs, buttons and divs while keeping `.focus()` available.

**Trust boundaries**

Values from `localStorage`, `JSON.parse` and the network are `unknown` in
reality. Returning `JSON.parse(raw)` as `T` is an assumption: fine for your
own storage keys, worth a validator (exercise 7) for anything shared or
versioned.
</details>
