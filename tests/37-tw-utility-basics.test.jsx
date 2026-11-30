import { render, screen } from '@testing-library/react';
import ProfileCard from '@ex/37-tw-utility-basics/ProfileCard.jsx';
import { setupTailwind, style, expected, centerX, px } from './tw.js';

beforeEach(() => setupTailwind());

function setup() {
  render(<ProfileCard />);
  return {
    card: screen.getByRole('article'),
    avatar: screen.getByRole('img', { name: 'Ada Lovelace' }),
    name: screen.getByRole('heading', { level: 2 }),
    role: screen.getByText('Staff Engineer'),
    bio: screen.getByText(/Analytical Engine/),
    contact: screen.getByRole('link', { name: 'Contact' }),
  };
}

describe('37 · Tailwind basics: profile card', () => {
  test('card: white, 24px padding, 12px corners, 1px slate-200 border', async () => {
    const { card } = setup();
    const s = style(card);
    expect(s.backgroundColor).toBe(await expected('bg-white', 'backgroundColor'));
    for (const side of ['Top', 'Right', 'Bottom', 'Left']) expect(s[`padding${side}`]).toBe('24px');
    expect(s.borderTopLeftRadius).toBe('12px');
    expect(s.borderBottomRightRadius).toBe('12px');
    expect(s.borderTopWidth).toBe('1px');
    expect(s.borderTopStyle).toBe('solid');
    expect(s.borderTopColor).toBe(await expected('border-slate-200', 'borderTopColor'));
  });

  test('card: medium shadow, centred text, at most 384px wide and centred on the page', async () => {
    const { card } = setup();
    const s = style(card);
    expect(s.boxShadow).toBe(await expected('shadow-md', 'boxShadow'));
    expect(s.textAlign).toBe('center');
    expect(s.maxWidth).toBe('384px');
    expect(Math.abs(centerX(card) - centerX(document.body))).toBeLessThan(1);
  });

  test('avatar: 96×96, fully round, centred in the card', async () => {
    const { card, avatar } = setup();
    const s = style(avatar);
    expect(s.width).toBe('96px');
    expect(s.height).toBe('96px');
    expect(s.borderTopLeftRadius).toBe(await expected('rounded-full', 'borderTopLeftRadius'));
    expect(Math.abs(centerX(avatar) - centerX(card))).toBeLessThan(1);
  });

  test('name: 20px semibold slate-900, 16px below the avatar', async () => {
    const { name } = setup();
    const s = style(name);
    expect(s.fontSize).toBe('20px');
    expect(s.fontWeight).toBe('600');
    expect(s.color).toBe(await expected('text-slate-900', 'color'));
    expect(s.marginTop).toBe('16px');
  });

  test('role: 14px medium indigo-600', async () => {
    const { role } = setup();
    const s = style(role);
    expect(s.fontSize).toBe('14px');
    expect(s.fontWeight).toBe('500');
    expect(s.color).toBe(await expected('text-indigo-600', 'color'));
  });

  test('bio: slate-600, relaxed line height (1.625), 12px above', async () => {
    const { bio } = setup();
    const s = style(bio);
    expect(s.color).toBe(await expected('text-slate-600', 'color'));
    expect(px(s.lineHeight) / px(s.fontSize)).toBeCloseTo(1.625, 2);
    expect(s.marginTop).toBe('12px');
  });

  test('contact: an indigo-600 button-like link with white medium text', async () => {
    const { contact } = setup();
    const s = style(contact);
    expect(s.display).toBe('inline-block');
    expect(s.backgroundColor).toBe(await expected('bg-indigo-600', 'backgroundColor'));
    expect(s.color).toBe(await expected('text-white', 'color'));
    expect(s.fontWeight).toBe('500');
    expect([s.paddingTop, s.paddingRight, s.paddingBottom, s.paddingLeft]).toEqual(['8px', '16px', '8px', '16px']);
    expect(s.borderTopLeftRadius).toBe('8px');
    expect(s.marginTop).toBe('16px');
  });
});
