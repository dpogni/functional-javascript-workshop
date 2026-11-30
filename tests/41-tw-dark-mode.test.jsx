import { render, screen } from '@testing-library/react';
import StatsCard from '@ex/41-tw-dark-mode/StatsCard.jsx';
import { setupTailwind, setDark, setState, style, expected } from './tw.js';

beforeEach(() => setupTailwind());

function setup() {
  render(<StatsCard />);
  const card = screen.getByRole('region', { name: 'This week' });
  const terms = screen.getAllByRole('term');
  return {
    card,
    title: screen.getByRole('heading', { name: 'This week' }),
    badge: screen.getByText('Live'),
    rows: terms.map((t) => t.parentElement),
    term: terms[0],
    value: screen.getAllByRole('definition')[0],
    button: screen.getByRole('button', { name: 'View report' }),
  };
}

const dark = { dark: true };

describe('41 · Tailwind dark mode & design tokens: stats card', () => {
  test('card uses the theme: surface, ink, card radius, card shadow, line border, 24px padding', async () => {
    const { card } = setup();
    const s = style(card);
    expect(s.backgroundColor).toBe(await expected('bg-surface', 'backgroundColor'));
    expect(s.color).toBe(await expected('text-ink', 'color'));
    expect(s.borderTopLeftRadius).toBe('14px');
    expect(s.boxShadow).toBe(await expected('shadow-card', 'boxShadow'));
    expect(s.borderTopWidth).toBe('1px');
    expect(s.borderTopColor).toBe(await expected('border-line', 'borderTopColor'));
    expect(s.paddingTop).toBe('24px');
  });

  test('card in dark mode: the same classes switch to the dark values', async () => {
    const { card } = setup();
    setDark(true);
    const s = style(card);
    expect(s.backgroundColor).toBe(await expected('bg-surface', 'backgroundColor', dark));
    expect(s.color).toBe(await expected('text-ink', 'color', dark));
    expect(s.borderTopColor).toBe(await expected('border-line', 'borderTopColor', dark));
  });

  test('title: display font, 18px, semibold', async () => {
    const { title } = setup();
    expect(style(title).fontFamily).toBe(await expected('font-display', 'fontFamily'));
    expect(style(title).fontSize).toBe('18px');
    expect(style(title).fontWeight).toBe('600');
  });

  test('badge: brand-50 / brand-700 pill, 12px medium text', async () => {
    const { badge } = setup();
    const s = style(badge);
    expect(s.backgroundColor).toBe(await expected('bg-brand-50', 'backgroundColor'));
    expect(s.color).toBe(await expected('text-brand-700', 'color'));
    expect(s.borderTopLeftRadius).toBe(await expected('rounded-full', 'borderTopLeftRadius'));
    expect(s.fontSize).toBe('12px');
    expect(s.fontWeight).toBe('500');
  });

  test('badge in dark mode: brand-500 at 20% opacity, brand-300 text', async () => {
    const { badge } = setup();
    setDark(true);
    expect(style(badge).backgroundColor).toBe(await expected('bg-brand-500/20', 'backgroundColor'));
    expect(style(badge).color).toBe(await expected('text-brand-300', 'color'));
  });

  test('rows: label and value at opposite ends, 12px vertical padding, separated by line-colored rules', async () => {
    const { rows } = setup();
    const s = style(rows[1]);
    expect(s.display).toBe('flex');
    expect(s.justifyContent).toBe('space-between');
    expect(s.paddingTop).toBe('12px');
    expect(s.paddingBottom).toBe('12px');
    // A 1px rule between each pair of rows (on either the upper row's bottom or the lower row's top).
    const ruleBetween = (above, below, color) =>
      (style(above).borderBottomWidth === '1px' && style(above).borderBottomColor === color) ||
      (style(below).borderTopWidth === '1px' && style(below).borderTopColor === color);
    const light = await expected('border-line', 'borderTopColor');
    expect(ruleBetween(rows[0], rows[1], light)).toBe(true);
    expect(ruleBetween(rows[1], rows[2], light)).toBe(true);
    setDark(true);
    expect(ruleBetween(rows[0], rows[1], await expected('border-line', 'borderTopColor', dark))).toBe(true);
  });

  test('labels muted and 14px; values semibold with tabular (aligned) digits', async () => {
    const { term, value } = setup();
    expect(style(term).color).toBe(await expected('text-muted', 'color'));
    expect(style(term).fontSize).toBe('14px');
    expect(style(value).fontWeight).toBe('600');
    expect(style(value).fontVariantNumeric).toBe('tabular-nums');
  });

  test('button: brand-600, brand-700 on hover; brand-500 in dark mode', async () => {
    const { button } = setup();
    expect(style(button).backgroundColor).toBe(await expected('bg-brand-600', 'backgroundColor'));
    expect(style(button).color).toBe(await expected('text-white', 'color'));
    setState(button, 'hover');
    expect(style(button).backgroundColor).toBe(await expected('bg-brand-700', 'backgroundColor'));
    setState(button, 'hover', false);
    setDark(true);
    expect(style(button).backgroundColor).toBe(await expected('bg-brand-500', 'backgroundColor'));
  });
});
