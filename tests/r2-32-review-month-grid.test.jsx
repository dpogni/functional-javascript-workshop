import { act, render, screen, fireEvent } from '@testing-library/react';
import MonthGrid from '@ex/r2-32-review-month-grid/MonthGrid.jsx';
import { getRenderCounts, resetRenderCounts } from '@ex/r2-32-review-month-grid/renderTracker.js';

const DAYS = ['2024-03-04', '2024-03-05', '2024-03-06'];
const EVENTS = [
  { id: 1, day: '2024-03-04', title: 'Standup' },
  { id: 2, day: '2024-03-06', title: 'Review' },
];
const fmt = (locale, d) => new Intl.DateTimeFormat(locale, { weekday: 'short', day: 'numeric', timeZone: 'UTC' }).format(new Date(d));
const day = (d, locale = 'en-US') => screen.getByRole('button', { name: fmt(locale, d) });

beforeEach(() => resetRenderCounts());

describe('32 · Code review: week planner grid', () => {
  test('shows formatted dates and each day\'s events', () => {
    render(<MonthGrid days={DAYS} events={EVENTS} />);
    expect(day(DAYS[0])).toBeInTheDocument();
    expect(screen.getByText('Standup')).toBeInTheDocument();
    expect(screen.getByText('Review')).toBeInTheDocument();
    expect(getRenderCounts()).toEqual({ [DAYS[0]]: 1, [DAYS[1]]: 1, [DAYS[2]]: 1 });
  });

  test('clicking toggles selection; batched clicks on two days both count', () => {
    render(<MonthGrid days={DAYS} events={EVENTS} />);
    fireEvent.click(day(DAYS[1]));
    expect(day(DAYS[1])).toHaveAttribute('aria-pressed', 'true');
    fireEvent.click(day(DAYS[1]));
    expect(day(DAYS[1])).toHaveAttribute('aria-pressed', 'false');
    const a = day(DAYS[0]);
    const c = day(DAYS[2]);
    act(() => {
      a.click();
      c.click();
    });
    expect(day(DAYS[0])).toHaveAttribute('aria-pressed', 'true');
    expect(day(DAYS[2])).toHaveAttribute('aria-pressed', 'true');
  });

  test('typing a note re-renders zero cells', () => {
    render(<MonthGrid days={DAYS} events={EVENTS} />);
    resetRenderCounts();
    fireEvent.change(screen.getByLabelText('Note'), { target: { value: 'hi' } });
    fireEvent.change(screen.getByLabelText('Note'), { target: { value: 'hi there' } });
    expect(getRenderCounts()).toEqual({});
  });

  test('selecting a day re-renders only that cell', () => {
    render(<MonthGrid days={DAYS} events={EVENTS} />);
    resetRenderCounts();
    fireEvent.click(day(DAYS[1]));
    expect(getRenderCounts()).toEqual({ [DAYS[1]]: 1 });
  });

  test('a new locale re-formats every date', () => {
    const { rerender } = render(<MonthGrid days={DAYS} events={EVENTS} />);
    rerender(<MonthGrid days={DAYS} events={EVENTS} locale="fr-FR" />);
    for (const d of DAYS) expect(day(d, 'fr-FR')).toBeInTheDocument();
  });
});
