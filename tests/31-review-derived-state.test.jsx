import { Profiler } from 'react';
import { render, screen } from '@testing-library/react';
import CartSummary from '@ex/31-review-derived-state/CartSummary.jsx';

const ITEMS = [
  { id: 1, name: 'Coffee beans', price: 12.5, qty: 2 },
  { id: 2, name: 'Filter papers', price: 4, qty: 1 },
];
const TEN_OFF = { code: 'TEN', percentOff: 10 };

// Counts how many times React commits the summary to the screen.
function setup(props) {
  const commits = [];
  const wrap = (p) => (
    <Profiler id="summary" onRender={(id, phase) => commits.push(phase)}>
      <CartSummary {...p} />
    </Profiler>
  );
  const utils = render(wrap(props));
  return { commits, update: (p) => utils.rerender(wrap(p)) };
}

const text = (id) => screen.getByTestId(id).textContent.trim();
const lines = () => screen.getAllByRole('listitem').map((li) => li.textContent.replace(/\s+/g, ' ').trim());

describe('31 · Code review: order summary', () => {
  test('shows the lines, subtotal and total', () => {
    setup({ items: ITEMS });
    expect(lines()).toEqual(['Coffee beans × 2', 'Filter papers × 1']);
    expect(text('subtotal')).toBe('$29.00');
    expect(text('total')).toBe('$29.00');
    expect(screen.queryByTestId('discount')).not.toBeInTheDocument();
  });

  test('applies a coupon', () => {
    setup({ items: ITEMS, coupon: TEN_OFF });
    expect(screen.getByText('Coupon TEN')).toBeInTheDocument();
    expect(text('discount')).toBe('−$2.90');
    expect(text('total')).toBe('$26.10');
  });

  test('renders the correct numbers in a single commit (no flash of $0.00)', () => {
    const { commits } = setup({ items: ITEMS, coupon: TEN_OFF });
    expect(commits).toEqual(['mount']);
  });

  test('shows new items when the items prop changes', () => {
    const { update } = setup({ items: ITEMS });
    update({ items: [...ITEMS, { id: 3, name: 'Mug', price: 9, qty: 1 }] });
    expect(lines()).toEqual(['Coffee beans × 2', 'Filter papers × 1', 'Mug × 1']);
    expect(text('subtotal')).toBe('$38.00');
    expect(text('total')).toBe('$38.00');
  });

  test('a prop change is a single commit too', () => {
    const { commits, update } = setup({ items: ITEMS });
    commits.length = 0;
    update({ items: [ITEMS[0]], coupon: TEN_OFF });
    expect(commits).toHaveLength(1);
    expect(text('total')).toBe('$22.50');
  });

  test('adding and removing the coupon updates the totals', () => {
    const { update } = setup({ items: ITEMS });
    update({ items: ITEMS, coupon: { code: 'HALF', percentOff: 50 } });
    expect(text('total')).toBe('$14.50');
    update({ items: ITEMS, coupon: null });
    expect(text('total')).toBe('$29.00');
    expect(screen.queryByTestId('discount')).not.toBeInTheDocument();
  });
});
