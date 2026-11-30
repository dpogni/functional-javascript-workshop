import { act, renderHook } from '@testing-library/react';
import useTimeout from '@ex/r2-18-use-timeout/useTimeout.js';
import { useFakeTimers, advance, pendingTimers } from './helpers.js';

beforeEach(() => useFakeTimers());

const setup = (callback, delay) =>
  renderHook(({ callback, delay }) => useTimeout(callback, delay), { initialProps: { callback, delay } });

describe('18 · useTimeout with reset and clear', () => {
  test('calls the callback once after the delay', () => {
    const cb = vi.fn();
    setup(cb, 1000);
    advance(999);
    expect(cb).not.toHaveBeenCalled();
    advance(1);
    expect(cb).toHaveBeenCalledTimes(1);
    advance(5000);
    expect(cb).toHaveBeenCalledTimes(1);
    expect(pendingTimers()).toBe(0);
  });

  test('null delay means no timer', () => {
    const cb = vi.fn();
    setup(cb, null);
    expect(pendingTimers()).toBe(0);
    advance(10000);
    expect(cb).not.toHaveBeenCalled();
  });

  test('calls the latest callback without restarting the timer', () => {
    const first = vi.fn();
    const second = vi.fn();
    const { rerender } = setup(first, 1000);
    advance(600);
    rerender({ callback: second, delay: 1000 });
    advance(400);
    expect(first).not.toHaveBeenCalled();
    expect(second).toHaveBeenCalledTimes(1);
  });

  test('a new delay restarts the timer', () => {
    const cb = vi.fn();
    const { rerender } = setup(cb, 1000);
    advance(800);
    rerender({ callback: cb, delay: 500 });
    advance(499);
    expect(cb).not.toHaveBeenCalled();
    advance(1);
    expect(cb).toHaveBeenCalledTimes(1);
  });

  test('reset restarts the countdown, even after it fired; clear cancels it', () => {
    const cb = vi.fn();
    const { result } = setup(cb, 1000);
    advance(900);
    act(() => result.current.reset());
    advance(900);
    expect(cb).not.toHaveBeenCalled();
    advance(100);
    expect(cb).toHaveBeenCalledTimes(1);
    act(() => result.current.reset());
    advance(1000);
    expect(cb).toHaveBeenCalledTimes(2);
    act(() => result.current.reset());
    act(() => result.current.clear());
    advance(5000);
    expect(cb).toHaveBeenCalledTimes(2);
    expect(pendingTimers()).toBe(0);
  });

  test('reset and clear are stable; one timer at most; none after unmount', () => {
    const { result, rerender, unmount } = setup(() => {}, 1000);
    const { reset, clear } = result.current;
    rerender({ callback: () => {}, delay: 1000 });
    expect(result.current.reset).toBe(reset);
    expect(result.current.clear).toBe(clear);
    act(() => {
      reset();
      reset();
    });
    expect(pendingTimers()).toBe(1);
    unmount();
    expect(pendingTimers()).toBe(0);
  });
});
