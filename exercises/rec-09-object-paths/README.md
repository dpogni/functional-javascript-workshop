# 09 · Object paths: flatten and unflatten

**Stage:** 2 · Recursion on nested data · **Level:** Intermediate · **Topic:** Carrying a path (prefix) down the recursion · **File:** `paths.js`

**Builds on:** walking nested objects (6).  
**New here:** passing information **down** the recursion. So far each call
only returned something up. Here each call also needs to know *where it is*:
the path from the root, like `'user.address.city'`, built up as you go
deeper.

```js
flattenObject({ user: { name: 'Ada', tags: ['a', 'b'] } })
// { 'user.name': 'Ada', 'user.tags.0': 'a', 'user.tags.1': 'b' }
```

You see this shape in form libraries (`errors['address.zip']`), translation
files (`t('nav.home.title')`), query strings, and analytics events.

## Your task

In `paths.js`:

- `flattenObject(obj)`: a flat object whose keys are dot-separated paths to
  every leaf. Array items use their index (`'tags.0'`). **Empty** objects and
  arrays are kept as values (`{ a: {} }` → `{ a: {} }`) so nothing is lost.
  Leaves include `null`.
- `unflatten(flat)`: the reverse. Split each key on `.`; a path segment
  that's a whole number (`'0'`, `'12'`) creates an **array**, anything else
  an **object**. `unflatten(flattenObject(x))` gives back `x`.

You can assume keys in the input never contain dots themselves.

## Check it

Press **▶ Run tests**, or `npm run check rec-9`.

<details><summary>Hint</summary>

Give `flattenObject` a `prefix` parameter (default `''`) and an output object
to fill:

```js
for (const [key, value] of Object.entries(obj)) {
  const path = prefix ? `${prefix}.${key}` : key;
  // non-empty container → recurse with `path` as the new prefix
  // otherwise → out[path] = value
}
```

For `unflatten`, a recursive `setIn(target, segments, value)` works well: if
there's one segment left, assign it; otherwise create the child container
(an array if the *next* segment is a number) if it's missing, and recurse
with the rest of the segments.
</details>

<details><summary>Topics to read</summary>

- [`Object.entries`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/entries)
- [`String.prototype.split`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split)
- [Template literals](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Template_literals)
</details>

<details><summary>Full explainer (spoilers)</summary>

```js
const isContainer = (v) => v !== null && typeof v === 'object';

export function flattenObject(obj, prefix = '', out = {}) {
  for (const [key, value] of Object.entries(obj)) {
    const path = prefix ? `${prefix}.${key}` : key;
    if (isContainer(value) && Object.keys(value).length > 0) flattenObject(value, path, out);
    else out[path] = value;
  }
  return out;
}

function setIn(target, [segment, ...rest], value) {
  if (rest.length === 0) {
    target[segment] = value;
    return;
  }
  target[segment] ??= /^\d+$/.test(rest[0]) ? [] : {};
  setIn(target[segment], rest, value);
}

export function unflatten(flat) {
  const root = {};
  for (const [path, value] of Object.entries(flat)) setIn(root, path.split('.'), value);
  return root;
}
```

**Two kinds of parameters.** `prefix` flows *down*: each level adds its key,
so the deepest call knows the full path. `out` is *shared*: one object
filled by every call (the "accumulator" pattern), so no level has to merge
its children's results. Both have defaults, so callers just write
`flattenObject(x)`.

**The empty-container rule** is what makes the round trip lossless. Without
it, `{ tags: [] }` would flatten to `{}` and the key would vanish.

**`setIn`** walks one segment per call, creating containers on the way down.
`??=` assigns only when the child is missing, so two paths that share a
prefix (`a.b` and `a.c`) reuse the same object. Peeking at the *next*
segment decides between `[]` and `{}`.

**Follow-ups:**

- *Keys that contain dots?* Escape them (`a\.b`) or use an array of segments
  as the path, like lodash's `_.set(obj, ['a.b', 'c'], v)`.
- *Prototype pollution:* `unflatten({ '__proto__.isAdmin': true })` would
  write to `Object.prototype` through `target['__proto__']`. Real code must
  reject `__proto__`, `constructor` and `prototype` segments (or build on
  `Object.create(null)`). A strong security point to raise.
</details>
