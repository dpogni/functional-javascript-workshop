import { renderHook } from '@testing-library/react';
import useThrottle from '@ex/r2-17-use-throttle/useThrottle.js';
import { useFakeTimers, advance, pendingTimers } from './helpers.js';

beforeEach(() => useFakeTimers());

const setup = (value, interval = 500) =>
  renderHook(({ value, interval }) => useThrottle(value, interval), { initialProps: { value, interval } });

describe('17 · useThrottle', () => {
  test('returns the initial value immediately', () => {
    expect(setup('a').result.current).toBe('a');
  });

  test('a change after a quiet interval applies right away (leading edge)', () => {
    const { result, rerender } = setup('a');
    advance(600);
    rerender({ value: 'b', interval: 500 });
    expect(result.current).toBe('b');
  });

  test('changes inside the interval wait for its end, then apply the latest (trailing edge)', () => {
    const { result, rerender } = setup(0);
    advance(600);
    rerender({ value: 1, interval: 500 }); // leading: applies now
    expect(result.current).toBe(1);
    advance(100);
    rerender({ value: 2, interval: 500 });
    advance(100);
    rerender({ value: 3, interval: 500 });
    expect(result.current).toBe(1);
    advance(299);
    expect(result.current).toBe(1);
    advance(1);
    expect(result.current).toBe(3);
  });

  test('steady changes update about once per interval', () => {
    const { result, rerender } = setup(0, 300);
    advance(300);
    const seen = new Set();
    for (let v = 1; v <= 20; v++) {
      rerender({ value: v, interval: 300 });
      seen.add(result.current);
      advance(50);
    }
    advance(300);
    expect(result.current).toBe(20);
    expect(seen.size).toBeGreaterThanOrEqual(3);
    expect(seen.size).toBeLessThanOrEqual(6);
  });

  test('one pending timer at most; none after unmount', () => {
    const { rerender, unmount } = setup(0);
    for (let v = 1; v < 6; v++) {
      rerender({ value: v, interval: 500 });
      advance(50);
      expect(pendingTimers()).toBeLessThanOrEqual(1);
    }
    unmount();
    expect(pendingTimers()).toBe(0);
  });
});
