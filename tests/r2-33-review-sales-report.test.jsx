import { render, screen, fireEvent } from '@testing-library/react';
import SalesReport from '@ex/r2-33-review-sales-report/SalesReport.jsx';

const SALES = () =>
  Object.freeze([
    Object.freeze({ id: 1, date: '2024-01-05', amount: 120 }),
    Object.freeze({ id: 2, date: '2024-02-10', amount: 40 }),
    Object.freeze({ id: 3, date: '2024-03-15', amount: 300 }),
  ]);
const dates = () => screen.getAllByRole('row').map((r) => r.cells[0].textContent);
const amounts = () => screen.getAllByRole('row').map((r) => r.cells[1].textContent);
const newest = () => fireEvent.click(screen.getByLabelText(/newest first/i));

describe('33 · Code review: sales report', () => {
  test('newest first by default, formatted in dollars', () => {
    render(<SalesReport sales={SALES()} onExport={() => {}} />);
    expect(dates()).toEqual(['2024-03-15', '2024-02-10', '2024-01-05']);
    expect(amounts()).toEqual(['$300.00', '$40.00', '$120.00']);
  });

  test('toggling the order works every time', () => {
    render(<SalesReport sales={SALES()} onExport={() => {}} />);
    newest();
    expect(dates()).toEqual(['2024-01-05', '2024-02-10', '2024-03-15']);
    newest();
    expect(dates()).toEqual(['2024-03-15', '2024-02-10', '2024-01-05']);
    newest();
    expect(dates()).toEqual(['2024-01-05', '2024-02-10', '2024-03-15']);
  });

  test('the minimum amount filters', () => {
    render(<SalesReport sales={SALES()} onExport={() => {}} />);
    fireEvent.change(screen.getByLabelText(/minimum amount/i), { target: { value: '100' } });
    expect(dates()).toEqual(['2024-03-15', '2024-01-05']);
  });

  test('a new currency re-formats the amounts', () => {
    const sales = SALES();
    const { rerender } = render(<SalesReport sales={sales} onExport={() => {}} />);
    rerender(<SalesReport sales={sales} currency="EUR" onExport={() => {}} />);
    expect(amounts()).toEqual(['€300.00', '€40.00', '€120.00']);
  });

  test('Export sends the visible ids, in order, to the current onExport', () => {
    const first = vi.fn();
    const second = vi.fn();
    const sales = SALES();
    const { rerender } = render(<SalesReport sales={sales} onExport={first} />);
    fireEvent.change(screen.getByLabelText(/minimum amount/i), { target: { value: '100' } });
    newest();
    rerender(<SalesReport sales={sales} onExport={second} />);
    fireEvent.click(screen.getByRole('button', { name: 'Export' }));
    expect(first).not.toHaveBeenCalled();
    expect(second).toHaveBeenCalledWith([1, 3]);
  });
});
