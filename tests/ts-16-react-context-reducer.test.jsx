import { render, screen, fireEvent, renderHook, act } from '@testing-library/react';
import { cartReducer, CartProvider, useCart, cartTotal } from '@ex/ts-16-react-context-reducer/cart.tsx';
import { typeChecker } from './ts.js';

const { fileCompiles, compiles, code, rawCode } = typeChecker('ts-16-react-context-reducer', 'cart.tsx');

describe('16 · Typing context & reducers: cart', () => {
  test('your file compiles under strict mode', () => fileCompiles());
  test('CartItem, CartState and CartAction', () =>
    compiles(`
      import type { CartItem, CartState, CartAction } from './cart';
      type _1 = Expect<Equal<CartItem, { id: string; name: string; price: number; qty: number }>>;
      type _2 = Expect<Equal<CartState, { items: CartItem[] }>>;
      type _3 = Expect<Equal<CartAction['type'], 'add' | 'remove' | 'setQty' | 'clear'>>;
      type _4 = Expect<Equal<Extract<CartAction, { type: 'add' }>, { type: 'add'; item: Omit<CartItem, 'qty'> }>>;
      type _5 = Expect<Equal<Extract<CartAction, { type: 'setQty' }>, { type: 'setQty'; id: string; qty: number }>>;
    `)
  );

  test('dispatch only accepts valid actions; useCart is never null', () =>
    compiles(`
      import { useCart, cartReducer, type CartState, type CartAction } from './cart';
      import type { Dispatch } from 'react';
      function Demo() {
        const { state, dispatch } = useCart();
        type _1 = Expect<Equal<typeof state, CartState>>;
        type _2 = Expect<Equal<typeof dispatch, Dispatch<CartAction>>>;
        dispatch({ type: 'add', item: { id: 'a', name: 'Tea', price: 3 } });
        // @ts-expect-error setQty needs a qty
        dispatch({ type: 'setQty', id: 'a' });
        // @ts-expect-error unknown action
        dispatch({ type: 'empty' });
      }
      type _3 = Expect<Equal<ReturnType<typeof cartReducer>, CartState>>;
    `)
  );

  test('the reducer ends in an exhaustiveness check', async () => {
    expect(await code()).toMatch(/default:[\s\S]{0,40}(assertNever\(|satisfies never|:\s*never\s*=)/);
  });

  test('no any, and no `as` casts', async () => {
    const source = await code();
    expect(source).not.toMatch(/\bany\b/);
    expect(source).not.toMatch(/\bas\s+(?!const\b)\w/);
    expect(source).not.toMatch(/null!/);
  });

  test('the reducer works and does not mutate', () => {
    const empty = Object.freeze({ items: Object.freeze([]) });
    let s = cartReducer(empty, { type: 'add', item: { id: 'a', name: 'Tea', price: 3 } });
    s = cartReducer(s, { type: 'add', item: { id: 'a', name: 'Tea', price: 3 } });
    s = cartReducer(s, { type: 'add', item: { id: 'b', name: 'Cake', price: 4 } });
    expect(s.items).toEqual([
      { id: 'a', name: 'Tea', price: 3, qty: 2 },
      { id: 'b', name: 'Cake', price: 4, qty: 1 },
    ]);
    expect(cartTotal(s)).toBe(10);
    s = cartReducer(s, { type: 'setQty', id: 'a', qty: 0 });
    expect(s.items.map((i) => i.id)).toEqual(['b']);
    s = cartReducer(s, { type: 'remove', id: 'b' });
    expect(s.items).toEqual([]);
    expect(cartReducer(s, { type: 'clear' }).items).toEqual([]);
  });

  test('useCart works inside CartProvider and throws outside', () => {
    const { result } = renderHook(() => useCart(), { wrapper: CartProvider });
    act(() => result.current.dispatch({ type: 'add', item: { id: 'a', name: 'Tea', price: 3 } }));
    expect(result.current.state.items).toHaveLength(1);
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {});
    expect(() => renderHook(() => useCart())).toThrow(/CartProvider/);
    spy.mockRestore();
  });
});
