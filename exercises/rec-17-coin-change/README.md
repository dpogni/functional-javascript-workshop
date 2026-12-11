# 17 · Coin change: count the ways, find the fewest

**Stage:** 4 · Branching recursion · **Level:** Advanced · **Topic:** Recursion + memoization on a real problem, choosing the state · **File:** `coins.js` · ★ Interview problem

**Builds on:** memoization (14), include / exclude (15).  
**New here:** writing the recursion **and** the cache yourself, on the
problem interviewers love for dynamic programming. The hard part isn't the
cache, it's deciding what the **state** is (what each call's answer depends
on).

```js
countWays(5, [1, 2, 5])   // 4: 5 · 2+2+1 · 2+1+1+1 · 1+1+1+1+1
minCoins(11, [1, 2, 5])   // 3: 5+5+1
minCoins(3, [2])          // -1: impossible
```

## Your task

In `coins.js` (amounts and coins are positive whole numbers; you have an
unlimited supply of each coin). **Keep the `countCall(...)` lines.**

- `countWays(amount, coins)`: how many **combinations** of coins add up to
  `amount`. Order doesn't matter: `1+2` and `2+1` are the same way.
  `countWays(0, coins)` is `1` (use no coins).
- `minCoins(amount, coins)`: the fewest coins that add up to `amount`, or
  **`-1`** if it can't be done. `minCoins(0, coins)` is `0`.
  Watch out: always taking the biggest coin is wrong for coins like
  `[1, 7, 10]`: `14` is `7 + 7`, not `10 + 1 + 1 + 1 + 1`.

Both must be memoized: `countWays(500, [1, 5, 10, 25, 50, 100])` and
`minCoins(1000, [1, 7, 10, 22])` have to finish within the call budget.
Use a fresh cache for each top-level call: the coins change between calls.

## Check it

Press **▶ Run tests**, or `npm run check rec-17`.

<details><summary>Hint</summary>

**countWays.** To count combinations (not orderings), decide coin by coin:
with coin `i`, either use it at least once more (stay on coin `i`) or move
on to the next coin forever. The state is `(amount, i)`:

```js
ways(amount, i) = ways(amount - coins[i], i) + ways(amount, i + 1)
// ways(0, i) = 1;  amount < 0 or i === coins.length → 0
```

**minCoins.** The state is just `amount`: try every coin as the last one,
`1 + best(amount - coin)`, and keep the minimum. Use `Infinity` for
"impossible" inside the recursion, and turn it into `-1` at the end.

A fresh cache per call: create the `Map` inside the function and recurse
with an inner helper.
</details>

<details><summary>Topics to read</summary>

- [Change-making problem](https://en.wikipedia.org/wiki/Change-making_problem)
- [Dynamic programming](https://en.wikipedia.org/wiki/Dynamic_programming)
</details>

<details><summary>Full explainer (spoilers)</summary>

```js
import { countCall } from './callCounter.js';

export function countWays(amount, coins) {
  const cache = new Map();
  function ways(remaining, i) {
    countCall('countWays');
    if (remaining === 0) return 1;
    if (remaining < 0 || i === coins.length) return 0;
    const key = `${remaining},${i}`;
    if (!cache.has(key)) cache.set(key, ways(remaining - coins[i], i) + ways(remaining, i + 1));
    return cache.get(key);
  }
  return ways(amount, 0);
}

export function minCoins(amount, coins) {
  const cache = new Map();
  function best(remaining) {
    countCall('minCoins');
    if (remaining === 0) return 0;
    if (remaining < 0) return Infinity;
    if (!cache.has(remaining)) {
      let fewest = Infinity;
      for (const coin of coins) fewest = Math.min(fewest, 1 + best(remaining - coin));
      cache.set(remaining, fewest);
    }
    return cache.get(remaining);
  }
  const result = best(amount);
  return result === Infinity ? -1 : result;
}
```

**Combinations vs. permutations.** The tempting
`ways(a) = Σ ways(a - coin)` counts `1+2` and `2+1` separately (that's the
"climbing stairs" problem). Fixing an order on the coins (the index `i`,
which only moves forward) means each combination is built in exactly one
way. That's why the state needs `i` too.

**Infinity as "impossible"** makes `Math.min` and `1 + …` just work: an
impossible branch never wins, and `1 + Infinity` is still `Infinity`. Only
the public function translates it to `-1`.

**Why a fresh cache per call.** The answer for amount `7` depends on the
coins. A module-level cache keyed only by `amount` would return answers from
a *previous* call with different coins: a quiet, real-world bug. Either put
the coins in the key or (simpler) scope the cache to the call.

**Greedy fails** for arbitrary coin systems, because taking the biggest
coin first can block a better combination. It happens to work for "canonical"
systems like US coins, which is a nice thing to point out.

**Complexity:** `O(amount × coins)` states, each `O(1)` (`countWays`) or
`O(coins)` (`minCoins`). Bottom-up versions fill an array of size
`amount + 1` and also avoid deep recursion: for `amount = 100,000` with a
`1` coin, the recursive version would overflow the stack.
</details>
