import { render, screen, fireEvent } from '@testing-library/react';
import Leaderboard from '@ex/r2-06-use-memo-leaderboard/Leaderboard.jsx';
import { getRankCalls, resetRankCalls } from '@ex/r2-06-use-memo-leaderboard/slowRank.js';

const PLAYERS = [
  { name: 'Ada', score: 40 },
  { name: 'Grace', score: 90 },
  { name: 'Linus', score: 65 },
];
const names = () => screen.queryAllByRole('listitem').map((li) => li.textContent);
const min = () => screen.getByLabelText(/minimum score/i);
const compact = () => screen.getByLabelText(/compact/i);

beforeEach(() => resetRankCalls());

describe('6 · useMemo: leaderboard', () => {
  test('ranks players by score, highest first', () => {
    render(<Leaderboard players={PLAYERS} />);
    expect(names()).toEqual(['Grace (90)', 'Linus (65)', 'Ada (40)']);
    expect(getRankCalls()).toBe(1);
  });

  test('Minimum score filters', () => {
    render(<Leaderboard players={PLAYERS} />);
    fireEvent.change(min(), { target: { value: '50' } });
    expect(names()).toEqual(['Grace (90)', 'Linus (65)']);
  });

  test('Compact still toggles', () => {
    render(<Leaderboard players={PLAYERS} />);
    fireEvent.click(compact());
    expect(screen.getByTestId('ranking')).toHaveAttribute('data-compact', 'true');
  });

  test('toggling Compact does not re-run slowRank', () => {
    render(<Leaderboard players={PLAYERS} />);
    resetRankCalls();
    fireEvent.click(compact());
    fireEvent.click(compact());
    expect(getRankCalls()).toBe(0);
  });

  test('each Minimum score change runs slowRank once', () => {
    render(<Leaderboard players={PLAYERS} />);
    resetRankCalls();
    fireEvent.change(min(), { target: { value: '50' } });
    fireEvent.click(compact());
    fireEvent.change(min(), { target: { value: '70' } });
    expect(getRankCalls()).toBe(2);
    expect(names()).toEqual(['Grace (90)']);
  });

  test('a new players array is ranked again; the same one is not', () => {
    const { rerender } = render(<Leaderboard players={PLAYERS} />);
    resetRankCalls();
    rerender(<Leaderboard players={PLAYERS} />);
    expect(getRankCalls()).toBe(0);
    rerender(<Leaderboard players={[...PLAYERS, { name: 'Ken', score: 99 }]} />);
    expect(names()[0]).toBe('Ken (99)');
  });
});
