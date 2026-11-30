import { render, screen, fireEvent, within } from '@testing-library/react';
import NotificationCenter from '@ex/r2-36-review-notification-center/NotificationCenter.jsx';
import { useFakeTimers, advance, pendingTimers } from './helpers.js';

const ADA = { name: 'Ada' };
const NOTES = () =>
  Object.freeze([
    Object.freeze({ id: 'a', text: 'Build passed', details: 'main #812', time: 3 }),
    Object.freeze({ id: 'b', text: 'New comment', details: 'on PR #44', time: 5 }),
    Object.freeze({ id: 'c', text: 'Deploy started', details: 'prod', time: 1 }),
    Object.freeze({ id: 'd', text: 'Review requested', details: 'by Grace', time: 4 }),
  ]);
const texts = () => screen.queryAllByRole('listitem').map((li) => li.firstChild.textContent.trim());

beforeEach(() => useFakeTimers());

describe('36 · Code review: notification center (capstone)', () => {
  test('signed out: a message, and nothing running in the background', () => {
    const { rerender } = render(<NotificationCenter user={null} />);
    expect(screen.getByText('Sign in to see notifications.')).toBeInTheDocument();
    rerender(<NotificationCenter user={ADA} initialNotifications={NOTES()} />);
    expect(pendingTimers()).toBe(1);
    rerender(<NotificationCenter user={null} />);
    expect(pendingTimers()).toBe(0);
    rerender(<NotificationCenter user={ADA} initialNotifications={NOTES()} />);
    expect(pendingTimers()).toBe(1);
  });

  test('newest first, without modifying the prop', () => {
    render(<NotificationCenter user={ADA} initialNotifications={NOTES()} />);
    expect(texts()).toEqual(['New comment', 'Review requested', 'Build passed', 'Deploy started']);
  });

  test('dismisses the oldest every 5 seconds', () => {
    render(<NotificationCenter user={ADA} initialNotifications={NOTES()} />);
    advance(5000);
    expect(texts()).toEqual(['New comment', 'Review requested', 'Build passed']);
    advance(5000);
    expect(texts()).toEqual(['New comment', 'Review requested']);
  });

  test('follows online/offline events and removes its listeners on unmount', () => {
    const added = [];
    const removed = [];
    const realAdd = window.addEventListener.bind(window);
    const realRemove = window.removeEventListener.bind(window);
    vi.spyOn(window, 'addEventListener').mockImplementation((type, fn, ...rest) => {
      if (type === 'online' || type === 'offline') added.push(fn);
      return realAdd(type, fn, ...rest);
    });
    vi.spyOn(window, 'removeEventListener').mockImplementation((type, fn, ...rest) => {
      if (type === 'online' || type === 'offline') removed.push(fn);
      return realRemove(type, fn, ...rest);
    });
    const { unmount } = render(<NotificationCenter user={ADA} initialNotifications={NOTES()} />);
    fireEvent(window, new Event('offline'));
    expect(screen.getByTestId('network')).toHaveTextContent('Offline');
    fireEvent(window, new Event('online'));
    expect(screen.getByTestId('network')).toHaveTextContent('Online');
    unmount();
    expect(added.length).toBeGreaterThan(0);
    expect(added.every((fn) => removed.includes(fn))).toBe(true);
  });

  test('expanded details stay open while others are dismissed', () => {
    render(<NotificationCenter user={ADA} initialNotifications={NOTES()} />);
    const row = screen.getAllByRole('listitem')[0];
    fireEvent.click(within(row).getByRole('button', { name: 'Details' }));
    expect(screen.getByText('on PR #44')).toBeInTheDocument();
    advance(5000);
    expect(screen.getByText('on PR #44')).toBeInTheDocument();
  });
});
