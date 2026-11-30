import { createElement } from 'react';
import { render, screen, fireEvent, renderHook, act } from '@testing-library/react';
import { useToggle, useLocalStorage, useAutoFocus, usePrevious } from '@ex/ts-15-react-hooks/hooks.ts';
import { typeChecker } from './ts.js';

const { fileCompiles, compiles, code, rawCode } = typeChecker('ts-15-react-hooks', 'hooks.ts');

describe('15 · Typing custom hooks', () => {
  test('your file compiles under strict mode', () => fileCompiles());
  test('useToggle returns a [boolean, () => void] tuple', () =>
    compiles(`
      import { useToggle } from './hooks';
      type _1 = Expect<Equal<ReturnType<typeof useToggle>, readonly [boolean, () => void]>>;
    `)
  );

  test('useLocalStorage takes its type from the initial value', () =>
    compiles(`
      import { useLocalStorage } from './hooks';
      import type { Dispatch, SetStateAction } from 'react';
      function Demo() {
        const [count, setCount] = useLocalStorage('count', 0);
        type _1 = Expect<Equal<typeof count, number>>;
        type _2 = Expect<Equal<typeof setCount, Dispatch<SetStateAction<number>>>>;
        setCount((c) => c + 1);
        // @ts-expect-error count is a number
        setCount('1');
        const [theme] = useLocalStorage<'light' | 'dark'>('theme', 'light');
        type _3 = Expect<Equal<typeof theme, 'light' | 'dark'>>;
      }
    `)
  );

  test('useAutoFocus returns a typed ref; usePrevious is generic', () =>
    compiles(`
      import { useAutoFocus, usePrevious } from './hooks';
      import type { RefObject } from 'react';
      function Demo() {
        const ref = useAutoFocus<HTMLInputElement>();
        type _1 = Expect<Equal<typeof ref, RefObject<HTMLInputElement | null>>>;
        const name: string = 'Ada';
        const prev = usePrevious(name);
        type _2 = Expect<Equal<typeof prev, string | undefined>>;
      }
      // @ts-expect-error only HTML elements
      useAutoFocus<string>();
    `)
  );

  test('no any', async () => {
    expect(await code()).not.toMatch(/\bany\b/);
  });

  test('useToggle and usePrevious work', () => {
    const t = renderHook(() => useToggle());
    expect(t.result.current[0]).toBe(false);
    act(() => t.result.current[1]());
    expect(t.result.current[0]).toBe(true);
    const p = renderHook(({ v }) => usePrevious(v), { initialProps: { v: 1 } });
    expect(p.result.current).toBeUndefined();
    p.rerender({ v: 2 });
    expect(p.result.current).toBe(1);
  });

  test('useLocalStorage persists and accepts updater functions', () => {
    const key = 'ts15-workshop-test';
    localStorage.removeItem(key);
    const first = renderHook(() => useLocalStorage(key, 1));
    act(() => first.result.current[1]((n) => n + 1));
    expect(first.result.current[0]).toBe(2);
    first.unmount();
    const second = renderHook(() => useLocalStorage(key, 1));
    expect(second.result.current[0]).toBe(2);
    localStorage.removeItem(key);
  });

  test('useAutoFocus focuses the element on mount', () => {
    function Field() {
      const ref = useAutoFocus();
      return createElement('input', { ref, 'aria-label': 'Name' });
    }
    render(createElement(Field));
    expect(screen.getByLabelText('Name')).toHaveFocus();
  });
});
