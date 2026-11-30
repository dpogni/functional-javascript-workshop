import { render, screen } from '@testing-library/react';
import BreathingGuide from '@ex/r2-16-breathing-guide/BreathingGuide.jsx';
import { useFakeTimers, advance, pendingTimers } from './helpers.js';

const phase = () => screen.getByTestId('phase').textContent.trim();
const seconds = () => screen.getByTestId('seconds').textContent.trim();
const tick = (n = 1) => {
  for (let i = 0; i < n; i++) advance(1000);
};

beforeEach(() => useFakeTimers());

describe('16 · Self-cycling breathing guide', () => {
  test('starts on Inhale with 4 seconds', () => {
    render(<BreathingGuide />);
    expect(phase()).toBe('Inhale');
    expect(seconds()).toBe('4');
  });

  test('counts the seconds down within a phase', () => {
    render(<BreathingGuide />);
    tick();
    expect(seconds()).toBe('3');
    tick(2);
    expect(seconds()).toBe('1');
    expect(phase()).toBe('Inhale');
  });

  test('Inhale 4s → Hold 7s → Exhale 8s → Inhale', () => {
    render(<BreathingGuide />);
    tick(4);
    expect(phase()).toBe('Hold');
    expect(seconds()).toBe('7');
    tick(7);
    expect(phase()).toBe('Exhale');
    expect(seconds()).toBe('8');
    tick(8);
    expect(phase()).toBe('Inhale');
    expect(seconds()).toBe('4');
  });

  test('uses custom durations', () => {
    render(<BreathingGuide durations={{ inhale: 2000, hold: 1000, exhale: 3000 }} />);
    tick(2);
    expect(phase()).toBe('Hold');
    tick(1);
    expect(phase()).toBe('Exhale');
    expect(seconds()).toBe('3');
  });

  test('one timer at a time; none after unmount', () => {
    const { rerender, unmount } = render(<BreathingGuide />);
    for (let i = 0; i < 6; i++) {
      tick();
      rerender(<BreathingGuide />);
      expect(pendingTimers()).toBeLessThanOrEqual(1);
    }
    unmount();
    expect(pendingTimers()).toBe(0);
  });
});
