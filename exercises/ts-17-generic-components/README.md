# 17 · Generic components: List & Select

**Stage:** 4 · TypeScript with React · **Level:** Advanced · **Topic:** Generic props, inference in JSX · **File:** `List.tsx`

**Builds on:** generics (5), props (13).  
**New here:** **generic components**: `function List<T>(props: ListProps<T>)`, so `renderItem` knows the item type from `items`, as in typed table, list and select components in every design system.

A list component typed with `any` gives no help to its users:

```tsx
<List items={users} renderItem={(u) => u.nmae} />   // compiles, renders undefined
```

Make the component generic and TypeScript infers `T` from `items`, then
checks `renderItem` against it:

```tsx
function List<T>({ items, renderItem }: { items: readonly T[]; renderItem: (item: T) => ReactNode }) { … }
```

## Your task

Make both components in `List.tsx` generic (no `any`), and export the props
types:

**`List<T>`** with **`ListProps<T>`**
- `items`: a readonly array of `T`
- `getKey(item)`: returns a `string` or `number` (used as the React key)
- `renderItem(item, index)`: returns anything renderable
- `emptyText?`: a string (default `Nothing here`)

**`Select<T>`** with **`SelectProps<T>`**
- `label`: string; `options`: readonly array of `T`; `value`: `T | null`
- `getLabel(option)` and `getValue(option)`: both return strings
- `onChange(option)`: receives the selected **`T`** (the whole object, not the string)

## Check it

Press **▶ Run tests**, or `npm run check ts-17`.

<details><summary>Hint</summary>

```tsx
export type ListProps<T> = {
  items: readonly T[];
  getKey: (item: T) => string | number;
  renderItem: (item: T, index: number) => ReactNode;
  emptyText?: string;
};
export function List<T>({ items, getKey, renderItem, emptyText = 'Nothing here' }: ListProps<T>) { … }
```
In a `.tsx` file, an arrow function needs `<T,>` (with the comma) so the
`<T>` isn't read as JSX. Function declarations don't have that problem.
</details>

<details><summary>Topics to read (official TypeScript / React docs)</summary>

- [Cheatsheet: Generic components](https://react-typescript-cheatsheet.netlify.app/docs/advanced/patterns_by_usecase/#generic-components)
- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [React: Using TypeScript](https://react.dev/learn/typescript)
</details>

<details><summary>Full explainer (spoilers)</summary>

**How inference flows in JSX**

`<List items={users} getKey={(u) => u.id} renderItem={(u) => u.name} />`:
TypeScript infers `T = User` from `items`, then types `u` in both callbacks.
A typo like `u.nmae` is an error *at the call site*, where the mistake is.

**`Select` returning the object, not the string**

DOM selects only know strings. A generic wrapper maps the chosen string back
to the original option (`options.find((o) => getValue(o) === e.target.value)`)
so `onChange` hands callers a typed `Plan` object. This is the difference
between a thin wrapper and a useful component.

**When the type argument can't be inferred**

`<Select<Plan> options={[]} …/>`: with an empty array there's nothing to
infer from, so pass it explicitly. JSX supports type arguments.

**Limits**

`memo(List)` or `forwardRef` (pre-React 19) lose the generic parameter,
because they return a non-generic component type. The usual fix is a cast to
`typeof List`. In React 19, `ref` is a prop, so most of the `forwardRef`
pain is gone.
</details>
