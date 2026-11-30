import { Profiler } from 'react';
import { render, screen } from '@testing-library/react';
import InboxSummary from '@ex/r2-31-review-inbox-summary/InboxSummary.jsx';

const MAIL = [
  { id: 1, subject: 'Invoice', read: false, archived: false },
  { id: 2, subject: 'Lunch?', read: true, archived: false },
  { id: 3, subject: 'Old thread', read: false, archived: true },
  { id: 4, subject: 'Deploy done', read: false, archived: false },
];

function setup(props) {
  const commits = [];
  const wrap = (p) => (
    <Profiler id="inbox" onRender={(id, phase) => commits.push(phase)}>
      <InboxSummary {...p} />
    </Profiler>
  );
  const utils = render(wrap(props));
  return { commits, update: (p) => utils.rerender(wrap(p)) };
}
const subjects = () => screen.queryAllByRole('listitem').map((li) => li.textContent);
const unread = () => screen.getByTestId('unread').textContent.trim();

describe('31 · Code review: inbox summary', () => {
  test('lists non-archived mail with the unread count', () => {
    setup({ messages: MAIL });
    expect(subjects()).toEqual(['Invoice', 'Lunch?', 'Deploy done']);
    expect(unread()).toBe('2 unread');
  });

  test('showArchived includes archived mail', () => {
    setup({ messages: MAIL, showArchived: true });
    expect(subjects()).toHaveLength(4);
    expect(unread()).toBe('3 unread');
  });

  test('correct on the first commit (no flash of 0 unread)', () => {
    const { commits } = setup({ messages: MAIL });
    expect(commits).toEqual(['mount']);
  });

  test('new mail from the parent shows up, in one commit', () => {
    const { commits, update } = setup({ messages: MAIL });
    commits.length = 0;
    update({ messages: [...MAIL, { id: 5, subject: 'New!', read: false, archived: false }] });
    expect(subjects()).toContain('New!');
    expect(unread()).toBe('3 unread');
    expect(commits).toHaveLength(1);
  });

  test('toggling showArchived updates in one commit', () => {
    const { commits, update } = setup({ messages: MAIL });
    commits.length = 0;
    update({ messages: MAIL, showArchived: true });
    expect(unread()).toBe('3 unread');
    expect(commits).toHaveLength(1);
  });
});
