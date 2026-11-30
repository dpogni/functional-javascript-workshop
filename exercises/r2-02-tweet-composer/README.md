# 2 · Controlled input: post composer

**Stage:** 1 · State & props · **Level:** Warm-up · **Topic:** Controlled textarea & derived values · **File:** `Composer.jsx`

**Builds on:** state (1). **Set A twin:** #2 Controlled input: live greeting.  
**New here:** a controlled `<textarea>`, and several values (remaining characters, over-limit flag, can-post) all derived from one piece of state.

A short-post composer with a character limit, like the ones on social sites.

## Your task

`export default function Composer({ limit = 280, onPost })`

- A controlled `<textarea>` labelled **Message**.
- `data-testid="remaining"` shows `<limit − length> characters left`
  (e.g. `275 characters left`, or `-3 characters left` when over).
- While over the limit, that element has `data-over="true"`
  (`"false"` otherwise).
- A **Post** button, `disabled` when the message is empty, only whitespace, or
  over the limit.
- Clicking **Post** calls `onPost(trimmedMessage)` and clears the textarea.

Use exactly **one** `useState`. Everything else is derived.

## Check it

Press **▶ Run tests**, or `npm run check r2-2`.

<details><summary>Hint</summary>

```jsx
const [text, setText] = useState('');
const remaining = limit - text.length;
const over = remaining < 0;
const canPost = text.trim() !== '' && !over;
```
</details>

<details><summary>Topics to read (official React docs)</summary>

- [Reacting to input with state](https://react.dev/learn/reacting-to-input-with-state)
- [`<textarea>` reference](https://react.dev/reference/react-dom/components/textarea)
- [Choosing the state structure (avoid redundant state)](https://react.dev/learn/choosing-the-state-structure#avoid-redundant-state)
</details>

<details><summary>Full explainer (spoilers)</summary>

**Derived, not stored**

`remaining`, `over` and `canPost` are all pure functions of `text` and
`limit`. As state they'd need updating together on every keystroke, and one
missed update is a bug. As constants they can't disagree. Note that
`limit` is a prop: if the parent changes it, derived values update for free,
which stored ones wouldn't.

**Counting what you send**

The counter uses the raw length (what the user sees) while `onPost` gets the
trimmed text. Decide deliberately which one the limit applies to; here it's
what's typed.

**Controlled `<textarea>`**

In React, `<textarea value={text}>` works exactly like `<input value>`. Use
`value`, not children, for the content.
</details>
