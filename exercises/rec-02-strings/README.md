# 02 · Recursion on strings: reverse, palindrome, count

**Stage:** 1 · Thinking recursively · **Level:** Warm-up · **Topic:** Shrinking the input: first character + the rest · **File:** `strings.js`

**Builds on:** base and recursive cases (1).  
**New here:** shrinking a string instead of a number. A string is its first
character plus *the rest*, and the rest is a smaller string:

```js
const first = str[0];
const rest = str.slice(1);   // '' when str has one character
```

The base case is usually the **empty string** (`''`), or a string so short the
answer is obvious.

## Your task

In `strings.js`, **without loops** or array methods (`split`, `reverse`,
`join`, `map`, ...):

- `reverse(str)`: `'abc'` → `'cba'`, `''` → `''`. Must call itself.
- `countChar(str, ch)`: how many times the single character `ch` appears.
  `countChar('banana', 'a')` is `3`. Must call itself.
- `isPalindrome(str)`: reads the same both ways, **ignoring case, spaces and
  punctuation**: `'Never odd or even'` and `'A man, a plan, a canal: Panama!'`
  are palindromes. Normalise once (`toLowerCase()` and `replace()` are fine),
  then check recursively by comparing the **first and last** characters. Don't
  just compare with `reverse(...)`: that builds a whole new string.

## Check it

Press **▶ Run tests**, or `npm run check rec-2`.

<details><summary>Hint</summary>

```js
reverse('abc') === reverse('bc') + 'a'
countChar('banana', 'a') === (first is 'a' ? 1 : 0) + countChar('anana', 'a')
```

For `isPalindrome`, write an inner helper that takes the normalised string:
if it's 0 or 1 characters long it's a palindrome; otherwise the ends must match
*and* the middle (`s.slice(1, -1)`) must be a palindrome.
</details>

<details><summary>Topics to read</summary>

- [`String.prototype.slice`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/slice)
- [`String.prototype.replace`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/replace) with a regular expression
- [Recursion (MDN glossary)](https://developer.mozilla.org/en-US/docs/Glossary/Recursion)
</details>

<details><summary>Full explainer (spoilers)</summary>

```js
export function reverse(str) {
  if (str === '') return '';
  return reverse(str.slice(1)) + str[0];
}

export function countChar(str, ch) {
  if (str === '') return 0;
  return (str[0] === ch ? 1 : 0) + countChar(str.slice(1), ch);
}

export function isPalindrome(str) {
  const check = (s) => s.length <= 1 || (s[0] === s.at(-1) && check(s.slice(1, -1)));
  return check(str.toLowerCase().replace(/[^a-z0-9]/g, ''));
}
```

**Two shapes of shrinking.** `reverse` and `countChar` peel off one end
(`first + rest`). `isPalindrome` peels off *both* ends at once, so it needs two
base cases: length 0 (even-length strings end here) and length 1 (odd-length
ones do). `s.length <= 1` covers both.

**Normalise outside the recursion.** Lower-casing and stripping punctuation at
every level would redo the same work `n` times. A common pattern: a public
function prepares the input and an inner helper does the recursion.

**Short-circuiting.** `s[0] === s.at(-1) && check(...)` stops at the first
mismatch: `&&` doesn't evaluate its right side when the left is false, so a
non-palindrome returns early.

**Costs.** Each `slice` copies the string, so these are `O(n²)` in time. You
can get `O(n)` by passing indexes instead of new strings:
`check(s, left, right)`, moving inward until `left >= right`. A good follow-up
to mention in an interview.
</details>
