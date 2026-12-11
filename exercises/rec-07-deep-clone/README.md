# 07 · Deep clone (with cycles)

**Stage:** 2 · Recursion on nested data · **Level:** Intermediate · **Topic:** Deep copies, Date / Map / Set, cycles with a WeakMap · **File:** `deepClone.js` · ★ Interview problem

**Builds on:** leaves vs containers (6).  
**New here:** **cycles** and shared references. Recursion assumes the data is
a tree; real object graphs can point back at themselves:

```js
const node = { name: 'a' };
node.self = node;      // a naïve deep clone recurses forever
```

The fix is to remember what you've already copied: a `WeakMap` from each
original object to its copy. Before copying, check the map; after creating a
copy (and *before* filling it), store it.

## Your task

Write `deepClone(value)` in `deepClone.js`, a deep copy where changing the
copy never affects the original:

- leaves (numbers, strings, booleans, `null`, `undefined`, symbols, bigints)
  are returned as they are; **functions** are copied by reference
- **arrays** → new arrays, **plain objects** → new objects, cloned deeply
- **`Date`** → a new `Date` with the same time
- **`Map`** and **`Set`** → new ones with deeply cloned keys / values
- **class instances** keep their prototype (`Object.getPrototypeOf`), so
  methods still work on the copy
- **cycles** work, and **shared references stay shared**: if the original
  points to the same object twice, the copy points to *one* copy of it twice

No `structuredClone` and no `JSON.parse(JSON.stringify(...))` (that one loses
`Date`s, `Map`s, `undefined` and throws on cycles; a classic follow-up).

## Check it

Press **▶ Run tests**, or `npm run check rec-7`.

<details><summary>Hint</summary>

```js
export function deepClone(value, seen = new WeakMap()) {
  if (typeof value !== 'object' || value === null) return value;
  if (seen.has(value)) return seen.get(value);
  // Date? Map? Set? Array? object? Create the empty copy, then:
  seen.set(value, copy);   // BEFORE recursing into the children
  // fill the copy with deepClone(child, seen)
}
```

`Object.create(Object.getPrototypeOf(value))` makes an empty object with the
same prototype; it works for plain objects and class instances alike.
</details>

<details><summary>Topics to read</summary>

- [`WeakMap`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/WeakMap)
- [`Object.getPrototypeOf`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/getPrototypeOf) / [`Object.create`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/create)
- [`structuredClone`](https://developer.mozilla.org/en-US/docs/Web/API/Window/structuredClone) (the built-in you're re-creating, and what it can't clone)
</details>

<details><summary>Full explainer (spoilers)</summary>

```js
export function deepClone(value, seen = new WeakMap()) {
  if (typeof value !== 'object' || value === null) return value;
  if (seen.has(value)) return seen.get(value);

  if (value instanceof Date) {
    const copy = new Date(value.getTime());
    seen.set(value, copy);
    return copy;
  }
  if (value instanceof Map) {
    const copy = new Map();
    seen.set(value, copy);
    for (const [k, v] of value) copy.set(deepClone(k, seen), deepClone(v, seen));
    return copy;
  }
  if (value instanceof Set) {
    const copy = new Set();
    seen.set(value, copy);
    for (const v of value) copy.add(deepClone(v, seen));
    return copy;
  }

  const copy = Array.isArray(value) ? [] : Object.create(Object.getPrototypeOf(value));
  seen.set(value, copy);
  for (const key of Object.keys(value)) copy[key] = deepClone(value[key], seen);
  return copy;
}
```

**Why register the copy before recursing.** With `a.self = a`, cloning `a`
creates `copyA`, then clones `a.self`, which is `a` again. If `copyA` is
already in `seen`, that inner call returns `copyA` and the cycle is
reproduced. Register it *after* the loop and the inner call starts cloning
`a` again… forever. The same map also keeps shared references shared (one
copy per original), which a naïve clone silently duplicates.

**Why a `WeakMap`.** Keys are compared by identity (perfect for "have I seen
this exact object?"), and a `WeakMap` doesn't keep its keys alive after the
clone finishes. A plain object can't use objects as keys at all.

**The `seen` parameter** is threaded through every recursive call with a
default value, so callers just write `deepClone(x)`. It's the "state shared
across the whole recursion" pattern: alternatives are a closure (an inner
helper function) or a class.

**Talking points:**

- `JSON.parse(JSON.stringify(x))`: drops `undefined` and functions, turns
  `Date`s into strings and `NaN` into `null`, loses `Map`/`Set`/prototypes,
  throws on cycles.
- `structuredClone` (built into browsers and Node 17+) handles cycles, `Date`,
  `Map`, `Set`, typed arrays… but **throws on functions** and drops
  prototypes (class instances come back as plain objects).
- Not handled here (mention, don't build): symbol keys
  (`Object.getOwnPropertySymbols`), getters/setters and non-enumerable
  properties (`Object.getOwnPropertyDescriptors`), `RegExp`, typed arrays,
  DOM nodes.
</details>
