import { render, screen, within } from '@testing-library/react';
import Pricing from '@ex/43-tw-capstone/Pricing.jsx';
import { setupTailwind, viewport, setDark, setState, style, expected, gridColumns, centerX, px } from './tw.js';

beforeEach(() => setupTailwind());

const rect = (el) => el.getBoundingClientRect();

function setup() {
  render(<Pricing />);
  const grid = screen.getByRole('list', { name: 'Plans' });
  const card = (name) => within(grid).getByRole('listitem', { name });
  return {
    heading: screen.getByRole('heading', { level: 2, name: 'Pricing' }),
    grid,
    cards: ['Starter', 'Pro', 'Enterprise'].map(card),
    starter: card('Starter'),
    pro: card('Pro'),
    badge: screen.getByText('Most popular'),
    ctas: within(grid).getAllByRole('link'),
  };
}

describe('43 · Tailwind capstone: pricing section', () => {
  test('heading: centred, bold slate-900, 30px → 36px from md', async () => {
    const { heading } = setup();
    await viewport(375);
    expect(style(heading).textAlign).toBe('center');
    expect(style(heading).fontWeight).toBe('700');
    expect(style(heading).fontSize).toBe('30px');
    expect(style(heading).color).toBe(await expected('text-slate-900', 'color'));
    await viewport(768);
    expect(style(heading).fontSize).toBe('36px');
  });

  test('plans: 1 column on phones, 3 from md, 24px apart', async () => {
    const { grid } = setup();
    await viewport(375);
    expect(gridColumns(grid)).toBe(1);
    expect(style(grid).rowGap).toBe('24px');
    await viewport(768);
    expect(gridColumns(grid)).toBe(3);
    expect(style(grid).columnGap).toBe('24px');
  });

  test('card: white, 1px slate-200 border, 16px corners, 32px padding, a vertical flex column', async () => {
    const { starter } = setup();
    const s = style(starter);
    expect(s.backgroundColor).toBe(await expected('bg-white', 'backgroundColor'));
    expect(s.borderTopWidth).toBe('1px');
    expect(s.borderTopColor).toBe(await expected('border-slate-200', 'borderTopColor'));
    expect(s.borderTopLeftRadius).toBe('16px');
    expect(s.paddingTop).toBe('32px');
    expect(s.paddingLeft).toBe('32px');
    expect(s.display).toBe('flex');
    expect(s.flexDirection).toBe('column');
  });

  test('popular plan: a 2px indigo-600 ring and a large shadow; others have neither', async () => {
    const { starter, pro } = setup();
    expect(style(pro).boxShadow).toBe(await expected('shadow-lg ring-2 ring-indigo-600', 'boxShadow'));
    expect(style(starter).boxShadow).toBe('none');
  });

  test('"Most popular" badge: centred on the card, straddling its top edge', async () => {
    const { pro, badge } = setup();
    await viewport(1024);
    expect(style(badge).position).toBe('absolute');
    expect(Math.abs(centerX(badge) - centerX(pro))).toBeLessThan(1);
    expect(rect(badge).top).toBeLessThan(rect(pro).top);
    expect(rect(badge).bottom).toBeGreaterThan(rect(pro).top);
    expect(style(badge).backgroundColor).toBe(await expected('bg-indigo-600', 'backgroundColor'));
    expect(style(badge).color).toBe(await expected('text-white', 'color'));
    expect(style(badge).fontSize).toBe('12px');
  });

  test('price: 36px bold amount and 14px slate-500 "/month" sharing a baseline', async () => {
    const { starter } = setup();
    const price = within(starter).getByTestId('price');
    const [amount, suffix] = price.children;
    expect(style(price).display).toBe('flex');
    expect(style(price).alignItems).toBe('baseline');
    expect(style(amount).fontSize).toBe('36px');
    expect(style(amount).fontWeight).toBe('700');
    expect(style(suffix).fontSize).toBe('14px');
    expect(style(suffix).color).toBe(await expected('text-slate-500', 'color'));
  });

  test('features: 12px apart; each a row with a 20px indigo-600 check that never shrinks, 8px from the text', async () => {
    const { pro } = setup();
    const items = within(within(pro).getByRole('list', { name: 'Pro features' })).getAllByRole('listitem');
    expect(Math.round(rect(items[1]).top - rect(items[0]).bottom)).toBe(12);
    expect(Math.round(rect(items[2]).top - rect(items[1]).bottom)).toBe(12);
    const s = style(items[0]);
    expect(s.display).toBe('flex');
    expect(s.columnGap).toBe('8px');
    const check = within(items[0]).getByTestId('check');
    expect(style(check).width).toBe('20px');
    expect(style(check).height).toBe('20px');
    expect(style(check).flexShrink).toBe('0');
    expect(style(check).color).toBe(await expected('text-indigo-600', 'color'));
  });

  test('call-to-action: full card width, centred text, and lined up across all cards from md', async () => {
    const { cards, ctas } = setup();
    await viewport(1024);
    for (const [i, cta] of ctas.entries()) {
      const card = cards[i];
      const inner = rect(card).width - px(style(card).paddingLeft) - px(style(card).paddingRight) - 2;
      expect(Math.abs(rect(cta).width - inner)).toBeLessThan(1);
      expect(style(cta).textAlign).toBe('center');
    }
    const bottoms = ctas.map((c) => Math.round(rect(c).bottom));
    expect(new Set(bottoms).size).toBe(1);
  });

  test('call-to-action colors: popular is indigo-600 (500 on hover); others indigo-50 with indigo-700 text', async () => {
    const { ctas } = setup();
    const [starterCta, proCta] = ctas;
    expect(style(proCta).backgroundColor).toBe(await expected('bg-indigo-600', 'backgroundColor'));
    expect(style(proCta).color).toBe(await expected('text-white', 'color'));
    setState(proCta, 'hover');
    expect(style(proCta).backgroundColor).toBe(await expected('bg-indigo-500', 'backgroundColor'));
    expect(style(starterCta).backgroundColor).toBe(await expected('bg-indigo-50', 'backgroundColor'));
    expect(style(starterCta).color).toBe(await expected('text-indigo-700', 'color'));
  });

  test('cards lift 4px on hover', async () => {
    const { starter } = setup();
    setState(starter, 'hover');
    expect(style(starter).translate).toBe(await expected('-translate-y-1', 'translate'));
  });

  test('dark mode: slate-900 cards with slate-800 borders, white heading', async () => {
    const { starter, heading } = setup();
    setDark(true);
    expect(style(starter).backgroundColor).toBe(await expected('bg-slate-900', 'backgroundColor'));
    expect(style(starter).borderTopColor).toBe(await expected('border-slate-800', 'borderTopColor'));
    expect(style(heading).color).toBe(await expected('text-white', 'color'));
  });
});
