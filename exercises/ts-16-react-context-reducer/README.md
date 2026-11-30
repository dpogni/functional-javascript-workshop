# 16 · Typing context & reducers: cart

**Stage:** 4 · TypeScript with React · **Level:** Advanced · **Topic:** Action unions, `Dispatch`, typed context with a null guard · **File:** `cart.tsx`

**Builds on:** exhaustive checks (8), hooks (15).  
**New here:** a **discriminated union of actions** for `useReducer`, a context typed as `Value | null` with a hook that guarantees non-null, and `Dispatch<Action>`.

This is the pattern behind most typed React state code:

```tsx
type Action = { type: 'add'; item: Item } | { type: 'remove'; id: string };
function reducer(state: State, action: Action): State { switch (action.type) { … } }

const Ctx = createContext<{ state: State; dispatch: Dispatch<Action> } | null>(null);
export function useCart() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useCart must be used inside <CartProvider>');
  return ctx;                     // never null for callers
}
```

## Your task

Type `cart.tsx` and export the types:

- **`CartItem`**: `{ id: string; name: string; price: number; qty: number }`
- **`CartState`**: `{ items: CartItem[] }`
- **`CartAction`**, a discriminated union of four actions:
  - `{ type: 'add'; item: Omit<CartItem, 'qty'> }`, which adds 1 (or increments)
  - `{ type: 'remove'; id: string }`
  - `{ type: 'setQty'; id: string; qty: number }`, where qty 0 or less removes it
  - `{ type: 'clear' }`
- **`cartReducer(state, action)`**: handles all four, exhaustively (`never`
  check in `default`), never mutating `state`
- The context value is `{ state: CartState; dispatch: Dispatch<CartAction> }`;
  **`useCart()`** returns it, **never `null`** (throw an `Error` mentioning
  `CartProvider` when used outside one)
- **`CartProvider`** takes `children`
- **`cartTotal(state)`** returns a `number`

## Check it

Press **▶ Run tests**, or `npm run check ts-16`.

<details><summary>Hint</summary>

```tsx
type CartContextValue = { state: CartState; dispatch: Dispatch<CartAction> };
const CartContext = createContext<CartContextValue | null>(null);

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (ctx === null) throw new Error('useCart must be used inside <CartProvider>');
  return ctx;
}
```
</details>

<details><summary>Topics to read (official TypeScript / React docs)</summary>

- [React: Using TypeScript (`useReducer`, `useContext`)](https://react.dev/learn/typescript#typing-usereducer)
- [Cheatsheet: Context](https://react-typescript-cheatsheet.netlify.app/docs/basic/getting-started/context)
- [Cheatsheet: `useReducer`](https://react-typescript-cheatsheet.netlify.app/docs/basic/getting-started/hooks#usereducer)
- [Discriminated unions](https://www.typescriptlang.org/docs/handbook/2/narrowing.html#discriminated-unions)
</details>

<details><summary>Full explainer (spoilers)</summary>

**Why actions as a discriminated union**

`dispatch({ type: 'setQty', id: 'a' })` (missing `qty`) and
`dispatch({ type: 'add', id: 'a' })` (wrong payload) are compile errors, and
inside each `case`, `action` is narrowed to that action's payload. Typos in
action types can't happen. The `never` check in `default` means a new action
must be handled before the code compiles.

**`createContext<Value | null>(null)` plus a guard hook**

There's no sensible default cart outside a provider, so the honest type is
`Value | null`. Consumers shouldn't deal with `null` everywhere, so the custom
hook checks once and returns `Value`. Avoid the common shortcut
`createContext<Value>(null!)` or `{} as Value`: it compiles, and crashes with
"cannot read properties of undefined" when a provider is missing.

**`Dispatch<CartAction>`**

That's the type of `useReducer`'s `dispatch` for this reducer. Exporting the
action type lets other modules build actions with checked payloads.

**Should state and dispatch share one context?**

For a small cart, yes. In bigger apps, split them into two contexts: components
that only dispatch (an "Add to cart" button) then don't re-render when the
cart changes, because `dispatch` is stable (React track, exercise 8).
</details>
