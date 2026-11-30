import { render, screen, within, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import OrderTable from '@ex/r2-28-order-table/OrderTable.jsx';

const ORDERS = () =>
  Object.freeze(
    [
      ['2024-03-04', 'Ada Lovelace', 'paid', 120],
      ['2024-01-15', 'Grace Hopper', 'pending', 45.5],
      ['2024-02-20', 'Alan Turing', 'paid', 300],
      ['2024-05-01', 'Ada Byron', 'refunded', 80],
      ['2024-04-11', 'Linus T', 'paid', 9.99],
      ['2024-01-02', 'Ken T', 'pending', 15],
      ['2024-06-30', 'Barbara L', 'paid', 210],
      ['2024-02-02', 'Edsger D', 'refunded', 60],
      ['2024-03-15', 'Margaret H', 'paid', 75],
    ].map(([date, customer, status, total], i) => Object.freeze({ id: i + 1, date, customer, status, total }))
  );

const rows = () => {
  const [, tbody] = screen.getAllByRole('rowgroup');
  return within(tbody).getAllByRole('row').map((r) => within(r).getAllByRole('cell').map((c) => c.textContent.trim()));
};
const customers = () => rows().map((r) => r[1]);
const info = () => screen.getByTestId('page-info').textContent.replace(/\s+/g, ' ').trim();
const header = (label) => screen.getByRole('button', { name: new RegExp(`^${label}`) });
const status = (value) => fireEvent.change(screen.getByLabelText('Status'), { target: { value } });

describe('28 · Order history: filter, sort, paginate', () => {
  test('first page in the given order, with formatted totals', () => {
    render(<OrderTable orders={ORDERS()} />);
    expect(rows()[0]).toEqual(['2024-03-04', 'Ada Lovelace', 'paid', '$120.00']);
    expect(customers()).toEqual(['Ada Lovelace', 'Grace Hopper', 'Alan Turing', 'Ada Byron']);
    expect(info()).toBe('Page 1 of 3');
    expect(screen.getByRole('button', { name: 'Previous' })).toBeDisabled();
  });

  test('status and search filters combine and reset to page 1', async () => {
    const user = userEvent.setup();
    render(<OrderTable orders={ORDERS()} />);
    fireEvent.click(screen.getByRole('button', { name: 'Next' }));
    status('paid');
    expect(info()).toBe('Page 1 of 2');
    await user.type(screen.getByLabelText('Search customers'), 'ADA');
    expect(customers()).toEqual(['Ada Lovelace']);
    status('all');
    expect(customers()).toEqual(['Ada Lovelace', 'Ada Byron']);
  });

  test('sorting by date and total toggles direction and sets aria-sort', () => {
    render(<OrderTable orders={ORDERS()} />);
    const th = (label) => header(label).closest('th');
    expect(th('Date')).toHaveAttribute('aria-sort', 'none');
    fireEvent.click(header('Date'));
    expect(rows().map((r) => r[0])).toEqual(['2024-01-02', '2024-01-15', '2024-02-02', '2024-02-20']);
    expect(th('Date')).toHaveAttribute('aria-sort', 'ascending');
    fireEvent.click(header('Date'));
    expect(rows()[0][0]).toBe('2024-06-30');
    expect(th('Date')).toHaveAttribute('aria-sort', 'descending');
    fireEvent.click(header('Total'));
    expect(rows().map((r) => r[3])).toEqual(['$9.99', '$15.00', '$45.50', '$60.00']);
    expect(th('Date')).toHaveAttribute('aria-sort', 'none');
  });

  test('sorting goes back to page 1', () => {
    render(<OrderTable orders={ORDERS()} />);
    fireEvent.click(screen.getByRole('button', { name: 'Next' }));
    fireEvent.click(screen.getByRole('button', { name: 'Next' }));
    fireEvent.click(header('Total'));
    expect(info()).toBe('Page 1 of 3');
  });

  test('no matches shows a message and a single page', async () => {
    const user = userEvent.setup();
    render(<OrderTable orders={ORDERS()} />);
    await user.type(screen.getByLabelText('Search customers'), 'zzz');
    expect(rows()).toEqual([['No orders match']]);
    expect(info()).toBe('Page 1 of 1');
    expect(screen.getByRole('button', { name: 'Next' })).toBeDisabled();
  });

  test('respects pageSize', () => {
    render(<OrderTable orders={ORDERS()} pageSize={5} />);
    expect(rows()).toHaveLength(5);
    expect(info()).toBe('Page 1 of 2');
  });
});
