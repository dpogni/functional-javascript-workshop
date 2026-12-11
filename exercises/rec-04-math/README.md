# 04 · Smaller by half: fast power, gcd, digits, binary

**Stage:** 1 · Thinking recursively · **Level:** Beginner · **Topic:** Shrinking faster than n − 1: halving, Euclid, digits · **File:** `math.js`

**Builds on:** base and recursive cases (1–3).  
**New here:** the recursive call doesn't have to be "one smaller". Shrinking
the problem by **half** at each step turns `n` calls into `log₂ n` calls.

`power(2, 10)` the slow way multiplies ten times. The fast way notices that
`2¹⁰ = (2⁵)²`, and `2⁵ = 2 × (2²)²`… so it needs only about four steps.

## Your task

In `math.js`, recursively, **without loops**:

- `power(base, exp)`: `base` to the power `exp`, for a whole number
  `exp ≥ 0`, **without** `**` or `Math.pow`. It must make `O(log exp)`
  calls: `power(2, 1000)` gets at most 12 calls. Keep the `countCall('power')`
  line at the top: it's how the test counts.
- `gcd(a, b)`: the greatest common divisor, with Euclid's rule
  `gcd(a, b) = gcd(b, a % b)`, and `gcd(a, 0) = a`.
  `gcd(48, 18)` is `6`.
- `digitSum(n)`: the sum of the digits of a whole number `n ≥ 0`.
  `digitSum(1234)` is `10`. No converting to a string: use `% 10` and
  `Math.floor(n / 10)`.
- `toBinary(n)`: `n ≥ 0` written in base 2 as a string: `5` → `'101'`,
  `0` → `'0'`. No `toString(2)`.

## Check it

Press **▶ Run tests**, or `npm run check rec-4`.

<details><summary>Hint</summary>

```js
const half = power(base, Math.floor(exp / 2));   // ONE call, then reuse it
exp % 2 === 0 ? half * half : half * half * base
```

Calling `power(base, exp / 2) * power(base, exp / 2)` gives the right answer
but makes two calls per level, which brings back `O(exp)` calls.

`toBinary(n)` is `toBinary(Math.floor(n / 2))` followed by the last bit,
`n % 2`. Careful with the base case so `5` doesn't come out as `'0101'`.
</details>

<details><summary>Topics to read</summary>

- [Exponentiation by squaring](https://en.wikipedia.org/wiki/Exponentiation_by_squaring)
- [Euclidean algorithm](https://en.wikipedia.org/wiki/Euclidean_algorithm)
- [Remainder `%` (MDN)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Remainder)
</details>

<details><summary>Full explainer (spoilers)</summary>

```js
import { countCall } from './callCounter.js';

export function power(base, exp) {
  countCall('power');
  if (exp === 0) return 1;
  const half = power(base, Math.floor(exp / 2));
  return exp % 2 === 0 ? half * half : half * half * base;
}

export function gcd(a, b) {
  if (b === 0) return a;
  return gcd(b, a % b);
}

export function digitSum(n) {
  if (n < 10) return n;
  return (n % 10) + digitSum(Math.floor(n / 10));
}

export function toBinary(n) {
  if (n < 2) return String(n);
  return toBinary(Math.floor(n / 2)) + (n % 2);
}
```

**Why halving matters.** The number of calls is the number of times you can
halve `exp` before reaching 0: about `log₂(exp) + 1`. For `exp = 1,000,000`
that's 21 calls instead of a million. This is the same idea behind binary
search and merge sort (exercise 20): **divide the problem, don't just
nibble at it.**

**The trap: two calls per level.** `power(b, e/2) * power(b, e/2)` makes two
calls at each level, so the calls double as the input halves:
`2^(log₂ e) = e` calls in total, and you're back to linear. Store the
result of the one call and reuse it. (Memoization in exercise 14 is the
general version of "don't compute the same thing twice".)

**Euclid's algorithm** is recursion that's been around for 2,300 years:
the divisors that `a` and `b` share are exactly those that `b` and `a % b`
share, and the numbers get smaller every step. It's a **tail call**: the
recursive call is the very last thing the function does, so it maps directly
onto a loop (`while (b) [a, b] = [b, a % b]`).

**Building output on the way back.** `toBinary` makes the recursive call
*first*, then appends the last digit, so the most significant bit (from the
deepest call) ends up on the left. The same "recurse, then add your part"
order prints digits in base 10, 16 or any other base.
</details>
