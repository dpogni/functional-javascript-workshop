import { render, screen, fireEvent } from '@testing-library/react';
import CopyButton from '@ex/r2-14-copy-button/CopyButton.jsx';
import { useFakeTimers, advance, pendingTimers } from './helpers.js';

const button = () => screen.getByRole('button');
const label = () => button().textContent.trim();

beforeEach(() => useFakeTimers());

describe('14 · setTimeout with cleanup: copy button', () => {
  test('reads Copy, with no timer, before any click', () => {
    render(<CopyButton text="abc" copy={() => {}} />);
    expect(label()).toBe('Copy');
    expect(pendingTimers()).toBe(0);
  });

  test('clicking copies the text and shows Copied!', () => {
    const copy = vi.fn();
    render(<CopyButton text="sk-123" copy={copy} />);
    fireEvent.click(button());
    expect(copy).toHaveBeenCalledWith('sk-123');
    expect(label()).toBe('Copied!');
  });

  test('goes back to Copy after the duration (1500ms by default)', () => {
    const { unmount } = render(<CopyButton text="a" copy={() => {}} />);
    fireEvent.click(button());
    advance(1499);
    expect(label()).toBe('Copied!');
    advance(1);
    expect(label()).toBe('Copy');
    unmount();
    render(<CopyButton text="a" copy={() => {}} duration={300} />);
    fireEvent.click(button());
    advance(300);
    expect(label()).toBe('Copy');
  });

  test('clicking again restarts the countdown', () => {
    render(<CopyButton text="a" copy={() => {}} />);
    fireEvent.click(button());
    advance(1000);
    fireEvent.click(button());
    advance(1000);
    expect(label()).toBe('Copied!');
    advance(500);
    expect(label()).toBe('Copy');
  });

  test('never more than one pending timer; none after unmount', () => {
    const { unmount } = render(<CopyButton text="a" copy={() => {}} />);
    for (let i = 0; i < 4; i++) {
      fireEvent.click(button());
      advance(100);
      expect(pendingTimers()).toBe(1);
    }
    unmount();
    expect(pendingTimers()).toBe(0);
  });
});
