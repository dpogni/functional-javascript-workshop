import { act, render, screen, fireEvent } from '@testing-library/react';
import ProductGrid from '@ex/32-review-memo-props/ProductGrid.jsx';
import { getRenderCounts, resetRenderCounts } from '@ex/32-review-memo-props/renderTracker.js';

const PRODUCTS = [
  { id: 'a', name: 'Coffee', price: 3.5 },
  { id: 'b', name: 'Bagel', price: 2.25 },
  { id: 'c', name: 'Juice', price: 4 },
];

const add = (name) => screen.getByRole('button', { name: `Add ${name}` });
const cartCount = () => screen.getByTestId('cart-count').textContent.trim();

beforeEach(() => resetRenderCounts());

describe('32 · Code review: product grid', () => {
  test('shows every product with a formatted price (each card renders once)', () => {
    render(<ProductGrid products={PRODUCTS} />);
    expect(screen.getByText('$3.50')).toBeInTheDocument();
    expect(screen.getByText('$2.25')).toBeInTheDocument();
    expect(getRenderCounts()).toEqual({ a: 1, b: 1, c: 1 });
  });

  test('adding products updates the cart count', () => {
    render(<ProductGrid products={PRODUCTS} />);
    fireEvent.click(add('Coffee'));
    fireEvent.click(add('Bagel'));
    fireEvent.click(add('Coffee'));
    expect(cartCount()).toBe('Cart: 3');
  });

  test('quick clicks batched together are all counted', () => {
    render(<ProductGrid products={PRODUCTS} />);
    const button = add('Juice');
    act(() => {
      button.click();
      button.click();
    });
    expect(cartCount()).toBe('Cart: 2');
  });

  test('adding to the cart re-renders zero cards', () => {
    render(<ProductGrid products={PRODUCTS} />);
    resetRenderCounts();
    fireEvent.click(add('Coffee'));
    fireEvent.click(add('Bagel'));
    expect(getRenderCounts()).toEqual({});
  });

  test('re-rendering with the same props re-renders zero cards', () => {
    const { rerender } = render(<ProductGrid products={PRODUCTS} />);
    resetRenderCounts();
    rerender(<ProductGrid products={PRODUCTS} />);
    expect(getRenderCounts()).toEqual({});
  });

  test('changing the currency re-formats every price', () => {
    const { rerender } = render(<ProductGrid products={PRODUCTS} />);
    rerender(<ProductGrid products={PRODUCTS} currency="EUR" />);
    expect(screen.getByText('€3.50')).toBeInTheDocument();
    expect(screen.getByText('€4.00')).toBeInTheDocument();
  });
});
