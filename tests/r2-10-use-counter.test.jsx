import { renderHook, act } from '@testing-library/react';
import useCounter from '@ex/r2-10-use-counter/useCounter.js';

describe('10 · Custom hook: useCounter', () => {
  test('works with no options', () => {
    const { result } = renderHook(() => useCounter());
    expect(result.current.count).toBe(0);
    act(() => result.current.increment());
    act(() => result.current.decrement());
    act(() => result.current.decrement());
    expect(result.current.count).toBe(-1);
  });

  test('uses initial and step', () => {
    const { result } = renderHook(() => useCounter({ initial: 10, step: 5 }));
    act(() => result.current.increment());
    expect(result.current.count).toBe(15);
    act(() => result.current.reset());
    expect(result.current.count).toBe(10);
  });

  test('stays within min and max, including set()', () => {
    const { result } = renderHook(() => useCounter({ initial: 1, min: 0, max: 3 }));
    act(() => {
      result.current.increment();
      result.current.increment();
      result.current.increment();
      result.current.increment();
    });
    expect(result.current.count).toBe(3);
    act(() => result.current.set(-5));
    expect(result.current.count).toBe(0);
    act(() => result.current.set(2));
    expect(result.current.count).toBe(2);
  });

  test('batched calls all count', () => {
    const { result } = renderHook(() => useCounter());
    act(() => {
      result.current.increment();
      result.current.increment();
      result.current.increment();
    });
    expect(result.current.count).toBe(3);
  });

  test('the functions keep their identity across renders', () => {
    const { result, rerender } = renderHook(() => useCounter({ min: 0, max: 10 }));
    const first = { ...result.current };
    act(() => result.current.increment());
    rerender();
    for (const name of ['increment', 'decrement', 'reset', 'set']) {
      expect(result.current[name]).toBe(first[name]);
    }
  });
});
