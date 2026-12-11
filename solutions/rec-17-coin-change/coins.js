import { countCall } from './callCounter.js';

export function countWays(amount, coins) {
  const cache = new Map(); // fresh per call: the answers depend on the coins
  function ways(remaining, i) {
    countCall('countWays');
    if (remaining === 0) return 1;
    if (remaining < 0 || i === coins.length) return 0;
    const key = `${remaining},${i}`;
    // Use coin i (again), or never use it from here on.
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
    if (remaining < 0) return Infinity; // impossible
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
