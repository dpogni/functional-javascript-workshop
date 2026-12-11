# 16 · Generate valid strings: parentheses and phone words

**Stage:** 4 · Branching recursion · **Level:** Intermediate · **Topic:** Backtracking with constraints: only build valid candidates · **File:** `generate.js` · ★ Interview problem

**Builds on:** generating every possibility (15).  
**New here:** adding **constraints** while you build, so invalid candidates
are never generated, instead of generating everything and filtering. Two
favourites from interview lists:

- **Generate parentheses:** all balanced strings of `n` pairs.
  `n = 3` → `((()))`, `(()())`, `(())()`, `()(())`, `()()()`.
- **Letter combinations of a phone number:** each digit maps to letters,
  as on an old phone keypad. `'23'` → `ad ae af bd be bf cd ce cf`.

```
2: abc   3: def   4: ghi   5: jkl
6: mno   7: pqrs  8: tuv   9: wxyz
```

## Your task

In `generate.js` (the order of the results doesn't matter):

- `generateParentheses(n)`: every balanced string with `n` pairs.
  `generateParentheses(0)` is `['']`. Build strings one character at a time
  and **only ever add a character that keeps the string valid**:
  `n = 10` has 16,796 answers, but there are over a million strings of
  20 brackets.
- `letterCombinations(digits)`: every word the digits could spell, using
  the keypad above. An empty string gives `[]`.

## Check it

Press **▶ Run tests**, or `npm run check rec-16`.

<details><summary>Hint</summary>

Track how many `(` and `)` you've used:

```js
function build(current, open, close) {
  if (current.length === 2 * n) { result.push(current); return; }
  if (open < n) build(current + '(', open + 1, close);       // can still open one
  if (close < open) build(current + ')', open, close + 1);   // only close what's open
}
```

For phone words: for each letter of the first digit, prepend it to every
combination of the remaining digits (or recurse with an index and the word
so far).
</details>

<details><summary>Topics to read</summary>

- [Backtracking](https://en.wikipedia.org/wiki/Backtracking)
- [Catalan numbers](https://en.wikipedia.org/wiki/Catalan_number) (how many balanced strings there are)
</details>

<details><summary>Full explainer (spoilers)</summary>

```js
export function generateParentheses(n) {
  const result = [];
  function build(current, open, close) {
    if (current.length === 2 * n) {
      result.push(current);
      return;
    }
    if (open < n) build(current + '(', open + 1, close);
    if (close < open) build(current + ')', open, close + 1);
  }
  build('', 0, 0);
  return result;
}

const KEYS = { 2: 'abc', 3: 'def', 4: 'ghi', 5: 'jkl', 6: 'mno', 7: 'pqrs', 8: 'tuv', 9: 'wxyz' };

export function letterCombinations(digits) {
  if (digits === '') return [];
  const result = [];
  function build(i, word) {
    if (i === digits.length) {
      result.push(word);
      return;
    }
    for (const letter of KEYS[digits[i]]) build(i + 1, word + letter);
  }
  build(0, '');
  return result;
}
```

**Pruning with invariants.** A prefix can still become balanced exactly when
`close ≤ open ≤ n`. Checking that *before* recursing means every branch of
the call tree ends in a valid answer, so the work is proportional to the
output (the Catalan number `C(n)`), not to `2^(2n)`. That's the essence of
backtracking: abandon a partial candidate the moment it can't succeed.

**State in parameters.** `current`, `open` and `close` describe the partial
answer completely. Because strings are immutable, `current + '('` creates a
new string for the child call and nothing has to be undone afterwards.
(With an array you'd `push`, recurse, then `pop`.)

**The inner function pattern.** `build` closes over `n`, `digits` and
`result`, so the recursive calls only pass what changes. The outer function
sets up, starts the recursion, and returns.

**Phone words** branch 3 or 4 ways per digit: `O(4ⁿ · n)` in the worst case,
again the size of the output. A common slip is returning `['']` for empty
input. Read the spec: here it's `[]`.
</details>
