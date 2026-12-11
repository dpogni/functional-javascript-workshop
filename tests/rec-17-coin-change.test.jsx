import { countWays, minCoins } from '@ex/rec-17-coin-change/coins.js';
import { resetCalls, getCallCount } from '@ex/rec-17-coin-change/callCounter.js';

// Bottom-up reference answers.
function waysRef(amount, coins) {
  const t = Array(amount + 1).fill(0);
  t[0] = 1;
  for (const c of coins) for (let a = c; a <= amount; a++) t[a] += t[a - c];
  return t[amount];
}
function minRef(amount, coins) {
  const t = Array(amount + 1).fill(Infinity);
  t[0] = 0;
  for (let a = 1; a <= amount; a++) for (const c of coins) if (c <= a) t[a] = Math.min(t[a], t[a - c] + 1);
  return t[amount] === Infinity ? -1 : t[amount];
}

describe('17 · Coin change', () => {
  test('countWays: small cases', () => {
    resetCalls(100_000);
    expect(countWays(0, [1, 2])).toBe(1);
    expect(countWays(5, [1, 2, 5])).toBe(4);
    expect(countWays(3, [2])).toBe(0);
    expect(countWays(10, [10])).toBe(1);
    expect(countWays(4, [1, 2, 3])).toBe(4);
  });

  test('countWays counts combinations, not orderings', () => {
    resetCalls(100_000);
    expect(countWays(3, [1, 2])).toBe(2); // 1+1+1 and 1+2 (2+1 is the same way)
  });

  test('countWays(500, US coins) within the call budget', () => {
    const coins = [1, 5, 10, 25, 50, 100];
    resetCalls(20_000);
    expect(countWays(500, coins)).toBe(waysRef(500, coins));
    expect(getCallCount('countWays')).toBeGreaterThan(0);
  });

  test('minCoins: small cases', () => {
    resetCalls(100_000);
    expect(minCoins(0, [1, 2])).toBe(0);
    expect(minCoins(11, [1, 2, 5])).toBe(3);
    expect(minCoins(3, [2])).toBe(-1);
    expect(minCoins(7, [2, 4])).toBe(-1);
  });

  test('minCoins is not greedy', () => {
    resetCalls(100_000);
    expect(minCoins(14, [1, 7, 10])).toBe(2);
    expect(minCoins(6, [1, 3, 4])).toBe(2);
  });

  test('minCoins(1000, [1, 7, 10, 22]) within the call budget', () => {
    resetCalls(20_000);
    expect(minCoins(1000, [1, 7, 10, 22])).toBe(minRef(1000, [1, 7, 10, 22]));
    expect(getCallCount('minCoins')).toBeGreaterThan(0);
  });

  test('a fresh cache for each call (the coins change)', () => {
    resetCalls(100_000);
    expect(minCoins(12, [1, 5])).toBe(4);
    expect(minCoins(12, [2, 6])).toBe(2);
    expect(minCoins(12, [5, 7])).toBe(2);
    expect(minCoins(12, [5])).toBe(-1);
    expect(countWays(12, [1, 5])).toBe(3);
    expect(countWays(12, [2, 6])).toBe(3);
    expect(countWays(12, [5])).toBe(0);
  });
});
