# 21 · Write your own JSON.stringify

**Stage:** 6 · Real-world recursion · **Level:** Advanced · **Topic:** Recursion that follows the shape of a format; cycles; edge cases · **File:** `stringify.js` · ★ Interview problem

**Builds on:** walking nested values (6), cycles (7).  
**New here:** recursion that mirrors a **grammar**. JSON is defined
recursively (a value is a string, number, …, an array *of values*, or an
object *of values*), so a serializer is one recursive function with a case
for each kind of value. Interviewers like this because the happy path is
easy and the edge cases show how carefully you read a spec.

## Your task

Write `stringify(value)` in `stringify.js`: the same output as
`JSON.stringify(value)` (no indentation argument), **without using `JSON`**.

| Value | Output |
|---|---|
| `null`, `true`, `false` | `null`, `true`, `false` |
| finite numbers | `String(n)`; `NaN` and `±Infinity` → `null` |
| strings | in double quotes, escaping `"` `\` and control characters: `\n` `\r` `\t` `\b` `\f`, other characters below U+0020 as `\u00XX` (lowercase hex) |
| arrays | `[a,b,c]`; `undefined`, functions and symbols become `null` |
| objects | `{"key":value}` for own enumerable keys; keys whose value is `undefined`, a function or a symbol are **left out** |
| anything with a `toJSON()` method (like `Date`) | serialize what `toJSON()` returns |
| `undefined`, a function or a symbol at the top level | `undefined` (not a string) |
| a **bigint** anywhere | throw a `TypeError` |
| a **cycle** | throw a `TypeError` |

## Check it

Press **▶ Run tests**, or `npm run check rec-21`.

<details><summary>Hint</summary>

Write a `serialize(value)` that returns a string, or `undefined` for "skip
me", and let arrays and objects decide what to do with that `undefined`:

```js
// arrays:  items.map((item) => serialize(item) ?? 'null')
// objects: skip entries where serialize(value) === undefined
```

For cycles, keep a `Set` of the objects you're *currently inside*: add before
serializing the children, delete after. (A shared object that appears twice
but isn't its own ancestor is fine: JSON just writes it twice.)

For strings, build the output character by character with a lookup for the
special escapes, and
`'\\u' + code.toString(16).padStart(4, '0')` for the other control characters.
</details>

<details><summary>Topics to read</summary>

- [`JSON.stringify` (MDN)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/stringify), especially "Description" and `toJSON()`
- [json.org](https://www.json.org/json-en.html): the grammar, in railroad diagrams
</details>

<details><summary>Full explainer (spoilers)</summary>

```js
const ESCAPES = { '"': '\\"', '\\': '\\\\', '\n': '\\n', '\r': '\\r', '\t': '\\t', '\b': '\\b', '\f': '\\f' };

function quote(str) {
  let out = '"';
  for (const ch of str) {
    const code = ch.charCodeAt(0);
    out += ESCAPES[ch] ?? (code < 0x20 ? '\\u' + code.toString(16).padStart(4, '0') : ch);
  }
  return out + '"';
}

export function stringify(value, ancestors = new Set()) {
  if (value !== null && typeof value === 'object' && typeof value.toJSON === 'function') value = value.toJSON();

  switch (typeof value) {
    case 'string': return quote(value);
    case 'number': return Number.isFinite(value) ? String(value) : 'null';
    case 'boolean': return String(value);
    case 'bigint': throw new TypeError('Do not know how to serialize a BigInt');
    case 'undefined': case 'function': case 'symbol': return undefined;
  }
  if (value === null) return 'null';

  if (ancestors.has(value)) throw new TypeError('Converting circular structure to JSON');
  ancestors.add(value);
  let out;
  if (Array.isArray(value)) {
    out = `[${value.map((item) => stringify(item, ancestors) ?? 'null').join(',')}]`;
  } else {
    const parts = [];
    for (const key of Object.keys(value)) {
      const s = stringify(value[key], ancestors);
      if (s !== undefined) parts.push(`${quote(key)}:${s}`);
    }
    out = `{${parts.join(',')}}`;
  }
  ancestors.delete(value);
  return out;
}
```

**One case per kind of value** is the whole design. `typeof` sorts the
leaves; arrays and objects recurse into their children with the same
function. Containers decide what a "skip me" (`undefined`) means: `null` in
an array (positions matter), omission in an object (keys don't).

**Ancestors, not "seen".** Exercise 7 used a `WeakMap` of *everything* seen,
because a clone must keep shared references shared. Here a shared object is
legal and simply written twice; only an object that contains *itself*
(somewhere beneath it) is an error. So the set holds the current path from
the root, adding on the way down and removing on the way back up.

**`toJSON` comes first**, before the type switch, because it can return
anything: `Date.prototype.toJSON` returns an ISO string, which then gets
quoted like any other string.

**Spec reading as a skill.** The details here (`NaN` → `null`, dropped
`undefined` keys, `null` in arrays, top-level `undefined`, the `TypeError`s)
are exactly the edge cases interviewers probe, and the bugs you meet when
sending data to an API: a `Map` serializes as `{}`, a `Date` as a string,
and a `NaN` silently becomes `null`.

**Not covered:** the `replacer` and `space` arguments, wrapper objects
(`new String('a')`), lone surrogates (`'\ud800'` is escaped by modern
engines), and keys that are integer-like (those come first in `Object.keys`
order, in JSON too).
</details>
