import { render, screen, fireEvent } from '@testing-library/react';
import Invoice from '@ex/33-review-stale-deps/Invoice.jsx';

const ITEMS = () => [
  { id: 1, name: 'Hosting', price: 20, qty: 1 },
  { id: 2, name: 'Domain', price: 12, qty: 2 },
  { id: 3, name: 'Support', price: 5, qty: 3 },
];

const names = () => screen.getAllByRole('row').map((r) => r.cells[0].textContent);
const total = () => screen.getByTestId('total').textContent.trim();
const sortBy = (value) => fireEvent.change(screen.getByLabelText('Sort by'), { target: { value } });
const typeNote = (value) => fireEvent.change(screen.getByLabelText('Note'), { target: { value } });
const submit = () => fireEvent.click(screen.getByRole('button', { name: 'Submit invoice' }));

describe('33 · Code review: invoice editor', () => {
  test('lists the lines sorted by name, with the total including tax', () => {
    render(<Invoice items={ITEMS()} taxRate={0.1} onSubmit={() => {}} />);
    expect(names()).toEqual(['Domain', 'Hosting', 'Support']);
    expect(total()).toBe('$64.90');
  });

  test('switching "Sort by" re-sorts the lines', () => {
    render(<Invoice items={ITEMS()} taxRate={0.1} onSubmit={() => {}} />);
    sortBy('price');
    expect(names()).toEqual(['Support', 'Domain', 'Hosting']);
    sortBy('name');
    expect(names()).toEqual(['Domain', 'Hosting', 'Support']);
  });

  test('does not modify the items prop', () => {
    const items = Object.freeze(ITEMS().map((i) => Object.freeze(i)));
    render(<Invoice items={items} taxRate={0} onSubmit={() => {}} />);
    sortBy('price');
    expect(names()).toEqual(['Support', 'Domain', 'Hosting']);
    expect(items.map((i) => i.name)).toEqual(['Hosting', 'Domain', 'Support']);
  });

  test('the total follows a new taxRate', () => {
    const { rerender } = render(<Invoice items={ITEMS()} taxRate={0.1} onSubmit={() => {}} />);
    rerender(<Invoice items={ITEMS()} taxRate={0.25} onSubmit={() => {}} />);
    expect(screen.getByText('Tax: 25%')).toBeInTheDocument();
    expect(total()).toBe('$73.75');
  });

  test('the total follows new items', () => {
    const items = ITEMS();
    const { rerender } = render(<Invoice items={items} taxRate={0} onSubmit={() => {}} />);
    rerender(<Invoice items={[...items, { id: 4, name: 'Backups', price: 10, qty: 1 }]} taxRate={0} onSubmit={() => {}} />);
    expect(total()).toBe('$69.00');
    expect(names()).toEqual(['Backups', 'Domain', 'Hosting', 'Support']);
  });

  test('submitting sends the note as currently typed', () => {
    const onSubmit = vi.fn();
    render(<Invoice items={ITEMS()} taxRate={0.1} onSubmit={onSubmit} />);
    typeNote('Thanks for your business!');
    submit();
    expect(onSubmit).toHaveBeenCalledTimes(1);
    const payload = onSubmit.mock.calls[0][0];
    expect(payload.note).toBe('Thanks for your business!');
    expect(payload.total).toBeCloseTo(64.9);
  });

  test('submitting calls the latest onSubmit prop', () => {
    const first = vi.fn();
    const second = vi.fn();
    const items = ITEMS();
    const { rerender } = render(<Invoice items={items} taxRate={0.1} onSubmit={first} />);
    rerender(<Invoice items={items} taxRate={0.1} onSubmit={second} />);
    submit();
    expect(first).not.toHaveBeenCalled();
    expect(second).toHaveBeenCalledTimes(1);
  });
});
