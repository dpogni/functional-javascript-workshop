import { render, screen, fireEvent } from '@testing-library/react';
import ActivityFeed from '@ex/36-review-capstone/ActivityFeed.jsx';
import { useFakeTimers, advance, pendingTimers } from './helpers.js';

const ADA = { name: 'Ada' };
const EVENTS = [
  { id: 2, text: 'Starred a repo' },
  { id: 1, text: 'Signed up' },
];

const items = () => screen.queryAllByRole('listitem').map((li) => li.textContent);
const updated = () => screen.getByTestId('updated').textContent.trim();
const post = (text) => {
  fireEvent.change(screen.getByLabelText('New activity'), { target: { value: text } });
  fireEvent.click(screen.getByRole('button', { name: 'Post' }));
};

const originalWidth = window.innerWidth;
afterEach(() => {
  window.innerWidth = originalWidth;
});

describe('36 · Code review: activity feed (capstone)', () => {
  test('signed out: asks the user to sign in', () => {
    render(<ActivityFeed user={null} />);
    expect(screen.getByText('Sign in to see your activity.')).toBeInTheDocument();
  });

  test('signing in after first rendering signed out shows the feed', () => {
    const { rerender } = render(<ActivityFeed user={null} initialEvents={EVENTS} />);
    rerender(<ActivityFeed user={ADA} initialEvents={EVENTS} />);
    expect(screen.getByRole('heading', { name: "Ada's activity" })).toBeInTheDocument();
    expect(items()).toEqual(['Starred a repo', 'Signed up']);
  });

  test('signed out, nothing keeps running in the background', () => {
    useFakeTimers();
    const { rerender } = render(<ActivityFeed user={null} />);
    expect(pendingTimers()).toBe(0);
    rerender(<ActivityFeed user={ADA} initialEvents={EVENTS} />);
    expect(pendingTimers()).toBe(1);
    rerender(<ActivityFeed user={null} initialEvents={EVENTS} />);
    expect(screen.getByText('Sign in to see your activity.')).toBeInTheDocument();
    expect(pendingTimers()).toBe(0);
  });

  test('signing out and in again does not start a second timer', () => {
    useFakeTimers();
    const { rerender } = render(<ActivityFeed user={ADA} initialEvents={EVENTS} />);
    rerender(<ActivityFeed user={null} />);
    rerender(<ActivityFeed user={ADA} initialEvents={EVENTS} />);
    expect(pendingTimers()).toBe(1);
  });

  test('shows the initial events', () => {
    render(<ActivityFeed user={ADA} initialEvents={EVENTS} />);
    expect(items()).toEqual(['Starred a repo', 'Signed up']);
  });

  test('posting adds the event at the top and clears the input', () => {
    render(<ActivityFeed user={ADA} initialEvents={EVENTS} />);
    post('Opened a PR');
    expect(items()).toEqual(['Opened a PR', 'Starred a repo', 'Signed up']);
    expect(screen.getByLabelText('New activity')).toHaveValue('');
  });

  test('posting twice in the same millisecond keeps both, with unique keys', () => {
    useFakeTimers(); // freezes Date.now()
    const errors = vi.spyOn(console, 'error').mockImplementation(() => {});
    render(<ActivityFeed user={ADA} initialEvents={EVENTS} />);
    post('First');
    post('Second');
    expect(items()).toEqual(['Second', 'First', 'Starred a repo', 'Signed up']);
    expect(errors).not.toHaveBeenCalled();
  });

  test('"Updated Ns ago" counts up every second and resets after posting', () => {
    useFakeTimers();
    render(<ActivityFeed user={ADA} initialEvents={EVENTS} />);
    expect(updated()).toBe('Updated 0s ago');
    advance(1000);
    advance(1000);
    advance(1000);
    expect(updated()).toBe('Updated 3s ago');
    post('Hello');
    expect(updated()).toBe('Updated 0s ago');
    advance(1000);
    expect(updated()).toBe('Updated 1s ago');
  });

  test('switches layout when the window is resized', () => {
    window.innerWidth = 1024;
    render(<ActivityFeed user={ADA} initialEvents={EVENTS} />);
    const section = screen.getByRole('heading').closest('section');
    expect(section).toHaveAttribute('data-layout', 'wide');
    window.innerWidth = 400;
    fireEvent(window, new Event('resize'));
    expect(section).toHaveAttribute('data-layout', 'narrow');
  });

  test('unmounting removes every listener and timer it added', () => {
    useFakeTimers();
    const added = [];
    const removed = [];
    const realAdd = window.addEventListener.bind(window);
    const realRemove = window.removeEventListener.bind(window);
    vi.spyOn(window, 'addEventListener').mockImplementation((type, fn, ...rest) => {
      if (type === 'resize') added.push(fn);
      return realAdd(type, fn, ...rest);
    });
    vi.spyOn(window, 'removeEventListener').mockImplementation((type, fn, ...rest) => {
      if (type === 'resize') removed.push(fn);
      return realRemove(type, fn, ...rest);
    });
    const { unmount } = render(<ActivityFeed user={ADA} initialEvents={EVENTS} />);
    expect(added.length).toBeGreaterThan(0);
    unmount();
    expect(added.every((fn) => removed.includes(fn))).toBe(true);
    expect(pendingTimers()).toBe(0);
  });
});
