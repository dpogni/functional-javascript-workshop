import { renderHook } from '@testing-library/react';
import useBodyClass from '@ex/r2-11-use-body-class/useBodyClass.js';

const has = (c) => document.body.classList.contains(c);
const setup = (className) => renderHook(({ c }) => useBodyClass(c), { initialProps: { c: className } });

afterEach(() => {
  document.body.className = '';
});

describe('11 · useEffect with cleanup: useBodyClass', () => {
  test('adds the class on mount and removes it on unmount', () => {
    const { unmount } = setup('modal-open');
    expect(has('modal-open')).toBe(true);
    unmount();
    expect(has('modal-open')).toBe(false);
  });

  test('switches classes when the argument changes', () => {
    const { rerender, unmount } = setup('theme-light');
    rerender({ c: 'theme-dark' });
    expect(has('theme-light')).toBe(false);
    expect(has('theme-dark')).toBe(true);
    unmount();
    expect(has('theme-dark')).toBe(false);
  });

  test("leaves a class that was already there before (it isn't ours)", () => {
    document.body.classList.add('dark');
    const { unmount } = setup('dark');
    expect(has('dark')).toBe(true);
    unmount();
    expect(has('dark')).toBe(true);
  });

  test('empty or null means no class', () => {
    const { rerender, unmount } = setup('');
    expect(document.body.className).toBe('');
    rerender({ c: null });
    expect(document.body.className).toBe('');
    rerender({ c: 'x' });
    expect(has('x')).toBe(true);
    unmount();
  });

  test('does not touch the body when the class is unchanged', () => {
    const { rerender } = setup('editor-open');
    document.body.classList.remove('editor-open'); // someone else removed it
    rerender({ c: 'editor-open' });
    rerender({ c: 'editor-open' });
    expect(has('editor-open')).toBe(false);
  });
});
