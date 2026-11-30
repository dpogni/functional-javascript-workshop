import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ReadingList from '@ex/r2-03-reading-list/ReadingList.jsx';

const input = () => screen.getByLabelText('Title');
const progress = () => screen.getByTestId('progress').textContent.replace(/\s+/g, ' ').trim();
const rows = () => screen.queryAllByRole('listitem');
const titles = () =>
  rows().map((li) => {
    const clone = li.cloneNode(true);
    clone.querySelectorAll('button').forEach((b) => b.remove());
    return clone.textContent.trim();
  });

describe('3 · List state: reading list', () => {
  test('starts empty', () => {
    render(<ReadingList />);
    expect(screen.getByText('No books yet')).toBeInTheDocument();
    expect(progress()).toBe('0 of 0 read');
  });

  test('renders initial books, unread', () => {
    render(<ReadingList initialBooks={['Dune', 'Emma']} />);
    expect(titles()).toEqual(['Dune', 'Emma']);
    expect(rows().map((li) => li.getAttribute('data-read'))).toEqual(['false', 'false']);
    expect(progress()).toBe('0 of 2 read');
  });

  test('adds trimmed titles with the button or Enter, ignoring blanks', async () => {
    const user = userEvent.setup();
    render(<ReadingList />);
    await user.type(input(), '  Dune  ');
    await user.click(screen.getByRole('button', { name: 'Add' }));
    await user.type(input(), 'Emma{Enter}');
    await user.type(input(), '   {Enter}');
    expect(titles()).toEqual(['Dune', 'Emma']);
    expect(input()).toHaveValue('   ');
  });

  test('marks a book read and unread', async () => {
    const user = userEvent.setup();
    render(<ReadingList initialBooks={['Dune', 'Emma']} />);
    await user.click(screen.getByRole('button', { name: 'Mark Emma as read' }));
    expect(rows()[1]).toHaveAttribute('data-read', 'true');
    expect(progress()).toBe('1 of 2 read');
    await user.click(screen.getByRole('button', { name: 'Mark Emma as unread' }));
    expect(rows()[1]).toHaveAttribute('data-read', 'false');
    expect(progress()).toBe('0 of 2 read');
  });

  test('removes a book', async () => {
    const user = userEvent.setup();
    render(<ReadingList initialBooks={['Dune', 'Emma']} />);
    await user.click(screen.getByRole('button', { name: 'Remove Dune' }));
    expect(titles()).toEqual(['Emma']);
    expect(progress()).toBe('0 of 1 read');
  });

  test('books with the same title are independent', async () => {
    const user = userEvent.setup();
    render(<ReadingList initialBooks={['Dune', 'Dune']} />);
    await user.click(within(rows()[1]).getByRole('button', { name: 'Mark Dune as read' }));
    expect(rows().map((li) => li.getAttribute('data-read'))).toEqual(['false', 'true']);
    await user.click(within(rows()[0]).getByRole('button', { name: 'Remove Dune' }));
    expect(rows()).toHaveLength(1);
    expect(rows()[0]).toHaveAttribute('data-read', 'true');
  });
});
