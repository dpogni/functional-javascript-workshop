import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import CommentThread from '@ex/r2-26-comment-thread/CommentThread.jsx';

const deepFreeze = (o) => {
  Object.values(o).forEach((v) => v && typeof v === 'object' && deepFreeze(v));
  return Object.freeze(o);
};
const THREAD = () =>
  deepFreeze([
    { id: 'c2', author: 'Grace', text: 'Second post', createdAt: '2024-03-01T11:00:00Z' },
    {
      id: 'c1',
      author: 'Ada',
      text: 'First post',
      createdAt: '2024-03-01T10:00:00Z',
      replies: [
        { id: 'r2', author: 'Linus', text: 'Later reply', createdAt: '2024-03-01T12:30:00Z' },
        {
          id: 'r1',
          author: 'Ken',
          text: 'Early reply',
          createdAt: '2024-03-01T12:00:00Z',
          replies: [{ id: 'rr1', author: 'Dennis', text: 'Deep reply', createdAt: '2024-03-01T13:00:00Z' }],
        },
      ],
    },
  ]);

const authorsIn = (list) => [...list.children].map((li) => li.querySelector('strong').textContent);
const top = () => screen.getByRole('list', { name: 'Comments' });

function setup() {
  const user = userEvent.setup();
  render(<CommentThread comments={THREAD()} />);
  return { user };
}

describe('26 · Nested comment thread', () => {
  test('top level sorted oldest first; replies collapsed', () => {
    setup();
    expect(authorsIn(top())).toEqual(['Ada', 'Grace']);
    expect(screen.queryByText('Early reply')).not.toBeInTheDocument();
  });

  test('toggle labels count replies; no button without replies', () => {
    setup();
    expect(screen.getByRole('button', { name: 'Show 2 replies' })).toHaveAttribute('aria-expanded', 'false');
    expect(within(top().children[1]).queryByRole('button')).not.toBeInTheDocument();
  });

  test('expanding shows replies sorted oldest first, at any depth', async () => {
    const { user } = setup();
    await user.click(screen.getByRole('button', { name: 'Show 2 replies' }));
    const replies = within(top().children[0]).getAllByRole('list')[0];
    expect(authorsIn(replies)).toEqual(['Ken', 'Linus']);
    expect(screen.getByRole('button', { name: 'Hide replies' })).toHaveAttribute('aria-expanded', 'true');
    await user.click(screen.getByRole('button', { name: 'Show 1 reply' }));
    expect(screen.getByText('Deep reply')).toBeInTheDocument();
  });

  test('re-expanding a parent restores its replies\' state', async () => {
    const { user } = setup();
    await user.click(screen.getByRole('button', { name: 'Show 2 replies' }));
    await user.click(screen.getByRole('button', { name: 'Show 1 reply' }));
    const [outer] = screen.getAllByRole('button', { name: 'Hide replies' });
    await user.click(outer);
    expect(screen.queryByText('Deep reply')).not.toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Show 2 replies' }));
    expect(screen.getByText('Deep reply')).toBeInTheDocument();
  });
});
