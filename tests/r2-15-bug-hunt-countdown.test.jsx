import { render, screen, fireEvent } from '@testing-library/react';
import Countdown from '@ex/r2-15-bug-hunt-countdown/Countdown.jsx';
import { useFakeTimers, advance, pendingTimers } from './helpers.js';

const remaining = () => screen.getByTestId('remaining').textContent.trim();

beforeEach(() => useFakeTimers());

describe('15 · Bug hunt: countdown stuck at 9', () => {
  test('counts down past 9 (no stale closure)', () => {
    render(<Countdown />);
    expect(remaining()).toBe('10');
    advance(1000);
    advance(1000);
    advance(1000);
    expect(remaining()).toBe('7');
  });

  test('respects from and interval', () => {
    render(<Countdown from={3} interval={200} />);
    advance(199);
    expect(remaining()).toBe('3');
    advance(1);
    advance(200);
    expect(remaining()).toBe('1');
  });

  test('shows Done! at zero and stops its timer', () => {
    render(<Countdown from={2} interval={100} />);
    advance(100);
    advance(100);
    expect(remaining()).toBe('Done!');
    expect(pendingTimers()).toBe(0);
    advance(1000);
    expect(remaining()).toBe('Done!');
  });

  test('Pause stops the timer; Resume continues', () => {
    render(<Countdown from={5} />);
    advance(1000);
    fireEvent.click(screen.getByRole('button', { name: 'Pause' }));
    expect(pendingTimers()).toBe(0);
    advance(3000);
    expect(remaining()).toBe('4');
    fireEvent.click(screen.getByRole('button', { name: 'Resume' }));
    advance(1000);
    expect(remaining()).toBe('3');
  });

  test('one timer at most; none after unmount', () => {
    const { rerender, unmount } = render(<Countdown from={9} />);
    for (let i = 0; i < 3; i++) {
      advance(1000);
      rerender(<Countdown from={9} />);
      expect(pendingTimers()).toBeLessThanOrEqual(1);
    }
    unmount();
    expect(pendingTimers()).toBe(0);
  });
});
