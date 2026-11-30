import { renderHook } from '@testing-library/react';
import useHasChanged from '@ex/r2-12-use-has-changed/useHasChanged.js';

const setup = (v) => renderHook(({ v }) => useHasChanged(v), { initialProps: { v } });

describe('12 · useHasChanged', () => {
  test('false on the first render', () => {
    expect(setup(1).result.current).toBe(false);
  });

  test('true right after a change, false when it stays the same', () => {
    const { result, rerender } = setup('a');
    rerender({ v: 'b' });
    expect(result.current).toBe(true);
    rerender({ v: 'b' });
    expect(result.current).toBe(false);
    rerender({ v: 'c' });
    expect(result.current).toBe(true);
  });

  test('compares like Object.is (objects by reference, NaN equals NaN)', () => {
    const obj = { x: 1 };
    const { result, rerender } = setup(obj);
    rerender({ v: obj });
    expect(result.current).toBe(false);
    rerender({ v: { x: 1 } });
    expect(result.current).toBe(true);
    rerender({ v: NaN });
    rerender({ v: NaN });
    expect(result.current).toBe(false);
  });

  test('undefined is a real value, not "no previous value"', () => {
    const { result, rerender } = setup(undefined);
    expect(result.current).toBe(false);
    rerender({ v: undefined });
    expect(result.current).toBe(false);
    rerender({ v: 0 });
    expect(result.current).toBe(true);
  });

  test('causes no extra renders', () => {
    let renders = 0;
    const { rerender } = renderHook(
      ({ v }) => {
        renders += 1;
        return useHasChanged(v);
      },
      { initialProps: { v: 1 } }
    );
    rerender({ v: 2 });
    rerender({ v: 3 });
    expect(renders).toBe(3);
  });
});
