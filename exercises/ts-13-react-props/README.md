# 13 · Typing props: Button, Badge, Card

**Stage:** 4 · TypeScript with React · **Level:** Intermediate · **Topic:** Props types, `ReactNode`, `ComponentPropsWithoutRef` · **File:** `components.tsx`

**Builds on:** object types (2), unions (3).  
**New here:** typing component **props**, `children` as `ReactNode`, and extending a native element's props (`ComponentPropsWithoutRef<'button'>`) so your `Button` accepts everything a `<button>` does.

Props are just an object type for the component's one parameter:

```tsx
type BadgeProps = { tone: 'info' | 'success'; children: ReactNode };
function Badge({ tone, children }: BadgeProps) { … }
```

For components that wrap a native element, don't retype `onClick`,
`disabled`, `aria-*` and the other 200 attributes. Extend them:

```tsx
type ButtonProps = ComponentPropsWithoutRef<'button'> & { variant?: 'primary' | 'danger' };
```

## Your task

`components.tsx` has three untyped components. Type them (and export the
types):

**`Button`** with **`ButtonProps`**
- everything a native `<button>` accepts (`onClick`, `disabled`, `type`,
  `aria-*`, ...), **plus**
- `variant?: ButtonVariant`, where **`ButtonVariant`** is
  `'primary' | 'secondary' | 'danger'`
- `size?: 'sm' | 'md' | 'lg'`
- `icon?`: anything React can render

**`Badge`** with **`BadgeProps`**: `tone` (`'info' | 'success' | 'warning'`)
and `children` are both **required**.

**`Card`** with **`CardProps`**: `title` (a string), `footer` (optional,
anything renderable) and `children` (required).

Behaviour stays as it is.

## Check it

Press **▶ Run tests**, or `npm run check ts-13`.

<details><summary>Hint</summary>

```tsx
import type { ComponentPropsWithoutRef, ReactNode } from 'react';
export type ButtonVariant = 'primary' | 'secondary' | 'danger';
export type ButtonProps = ComponentPropsWithoutRef<'button'> & {
  variant?: ButtonVariant;
  size?: 'sm' | 'md' | 'lg';
  icon?: ReactNode;
};
export function Button({ variant = 'primary', …rest }: ButtonProps) { … }
```
</details>

<details><summary>Topics to read (official TypeScript / React docs)</summary>

- [React: Using TypeScript (typing component props)](https://react.dev/learn/typescript#typing-component-props)
- [React TypeScript Cheatsheet: Basic props](https://react-typescript-cheatsheet.netlify.app/docs/basic/getting-started/basic_type_example)
- [Cheatsheet: Component props (`ComponentPropsWithoutRef`)](https://react-typescript-cheatsheet.netlify.app/docs/advanced/patterns_by_usecase/#wrappingmirroring-a-html-element)
- [Intersection Types](https://www.typescriptlang.org/docs/handbook/2/objects.html#intersection-types)
</details>

<details><summary>Full explainer (spoilers)</summary>

**One solution (Button)**

```tsx
export type ButtonProps = ComponentPropsWithoutRef<'button'> & {
  variant?: ButtonVariant;
  size?: 'sm' | 'md' | 'lg';
  icon?: ReactNode;
};
export function Button({ variant = 'primary', size = 'md', icon, children, type = 'button', ...rest }: ButtonProps) {
  return <button type={type} data-variant={variant} data-size={size} {...rest}>{icon}{children}</button>;
}
```

**`ReactNode` for anything renderable**

`ReactNode` covers strings, numbers, elements, arrays, fragments, `null`,
`undefined` and booleans. Use it for `children` and any "slot" prop
(`icon`, `footer`). `ReactElement` is narrower (only JSX elements) and is
rarely what you want for props.

**Required vs optional children**

`children: ReactNode` is still optional in practice, because `ReactNode`
includes `undefined`. TypeScript treats a property whose type includes
`undefined` as satisfied when it's missing only if it's marked `?`, so
`children: ReactNode` (without `?`) does make `<Badge tone="info" />` an
error. Use `children?: ReactNode` when it's genuinely optional.

**`ComponentPropsWithoutRef<'button'>` vs `ComponentProps` vs `ButtonHTMLAttributes`**

- `ComponentPropsWithoutRef<'button'>`: all props of `<button>` minus `ref`,
  the usual choice for wrappers.
- In React 19 `ref` is a normal prop for function components, so
  `ComponentProps<'button'>` (with `ref`) also works when you forward it.
- `ButtonHTMLAttributes<HTMLButtonElement>` is the older, more verbose spelling.

**Spreading `...rest`**

Destructure your own props first, then spread the rest onto the element.
That way `variant` doesn't end up as an unknown DOM attribute, and callers'
`onClick`, `aria-label` and `className` pass straight through, already typed.

**`interface` or `type` for props?**

Either. `type` composes with `&` and unions (needed for discriminated props
in exercise 19); `interface` can `extends`. Codebases pick one.
</details>
