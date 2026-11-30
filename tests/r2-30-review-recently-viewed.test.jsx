import { render, screen, fireEvent } from '@testing-library/react';
import RecentlyViewed from '@ex/r2-30-review-recently-viewed/RecentlyViewed.jsx';
import { getStats, resetStore } from '@ex/r2-30-review-recently-viewed/recentStore.js';

const PRODUCTS = { p1: 'Lamp', p2: 'Chair', p3: 'Desk', p4: 'Rug', p5: 'Shelf', p6: 'Clock', p7: 'Vase' };
const names = () => screen.queryAllByRole('listitem').map((li) => li.firstChild.textContent.trim());
const toggle = () => fireEvent.click(screen.getByRole('button', { name: /^(Hide|Show)$/ }));

beforeEach(() => resetStore(['p2', 'p3']));

describe('30 · Code review: recently viewed', () => {
  test('shows the saved products, minus the current one', () => {
    render(<RecentlyViewed productId="p1" products={PRODUCTS} />);
    expect(names()).toEqual(['Chair', 'Desk']);
    expect(getStats().stored).toEqual(['p1', 'p2', 'p3']);
  });

  test('reads the saved list once, however often it re-renders', () => {
    render(<RecentlyViewed productId="p1" products={PRODUCTS} />);
    toggle();
    toggle();
    toggle();
    expect(getStats().reads).toBe(1);
  });

  test('reports each product view once, not on unrelated re-renders', () => {
    const { rerender } = render(<RecentlyViewed productId="p1" products={PRODUCTS} />);
    toggle();
    toggle();
    expect(getStats().views).toEqual(['p1']);
    rerender(<RecentlyViewed productId="p4" products={PRODUCTS} />);
    expect(getStats().views).toEqual(['p1', 'p4']);
  });

  test('keeps the newest first, without duplicates, at most 5', () => {
    const { rerender } = render(<RecentlyViewed productId="p1" products={PRODUCTS} />);
    for (const id of ['p4', 'p5', 'p6', 'p2', 'p7']) rerender(<RecentlyViewed productId={id} products={PRODUCTS} />);
    expect(getStats().stored).toEqual(['p7', 'p2', 'p6', 'p5', 'p4']);
    expect(names()).toEqual(['Chair', 'Clock', 'Shelf', 'Rug']);
  });

  test('Remove works and the change is saved', () => {
    render(<RecentlyViewed productId="p1" products={PRODUCTS} />);
    fireEvent.click(screen.getByRole('button', { name: 'Remove Chair' }));
    expect(names()).toEqual(['Desk']);
    expect(getStats().stored).toEqual(['p1', 'p3']);
  });
});
