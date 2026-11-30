# 8 · Units provider (metric / imperial)

**Stage:** 2 · Context & memoization · **Level:** Beginner · **Topic:** Context with state, memoized value, guard hook · **File:** `units.jsx` · ★ Interview problem

**Builds on:** context (5), `useMemo` (6), `useCallback` (7). **Set A twin:** #8 Toggle theme provider.  
**New here:** the full provider pattern again, on a different domain: state in the provider, a memoized `{ value, action }` object, a stable action, and a hook that fails loudly.

A fitness app shows distances in kilometres or miles, switchable anywhere.

## Your task

`units.jsx` exports:

- **`UnitsProvider({ initialUnits = 'metric', children })`**: owns
  `'metric' | 'imperial'` state. Sibling providers are independent.
- **`useUnits()`**: returns `{ units, toggleUnits }`. Throws an `Error`
  mentioning `UnitsProvider` outside a provider. `toggleUnits` keeps the **same
  identity** across re-renders.
- **`UnitsToggle()`**: a button reading `Switch to imperial` (in metric) or
  `Switch to metric` (in imperial).
- **`Distance({ km })`**: renders `5 km` in metric, or the miles with **one
  decimal** in imperial: `3.1 mi` (1 km = 0.621371 mi). Metric shows the km
  value as given.

## Check it

Press **▶ Run tests**, or `npm run check r2-8`.

<details><summary>Hint</summary>

Same shape as Set A's theme provider: `useState`, `useCallback` with an
updater for the toggle, `useMemo` for the context value, `createContext(null)`
plus a guard in the hook.
</details>

<details><summary>Topics to read (official React docs)</summary>

- [Passing data deeply with context](https://react.dev/learn/passing-data-deeply-with-context)
- [Scaling up with reducer and context](https://react.dev/learn/scaling-up-with-reducer-and-context)
- [`useMemo` reference](https://react.dev/reference/react/useMemo)
- [`useCallback` reference](https://react.dev/reference/react/useCallback)
</details>

<details><summary>Full explainer (spoilers)</summary>

**One solution**

```jsx
const UnitsContext = createContext(null);
export function UnitsProvider({ initialUnits = 'metric', children }) {
  const [units, setUnits] = useState(initialUnits);
  const toggleUnits = useCallback(() => setUnits((u) => (u === 'metric' ? 'imperial' : 'metric')), []);
  const value = useMemo(() => ({ units, toggleUnits }), [units, toggleUnits]);
  return <UnitsContext.Provider value={value}>{children}</UnitsContext.Provider>;
}
```

**Formatting belongs in the consumer**

The context stores the *preference*, not converted numbers. Each `Distance`
converts its own value. Storing derived data in context (converted
distances) would duplicate state and go stale.

**Interview follow-up**

"How would you persist the choice?" Initialise lazily from `localStorage`
(`useState(() => localStorage.getItem('units') ?? initialUnits)`) and save in
an effect on `[units]`. Set B's code-review exercise 30 is about doing that
correctly.
</details>
