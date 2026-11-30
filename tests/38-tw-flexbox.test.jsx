import { render, screen, within } from '@testing-library/react';
import Inbox from '@ex/38-tw-flexbox/Inbox.jsx';
import { setupTailwind, viewport, style, expected, px } from './tw.js';

beforeEach(() => setupTailwind());

function setup() {
  render(<Inbox />);
  const rows = within(screen.getByRole('list', { name: 'Messages' })).getAllByRole('listitem');
  return {
    header: screen.getByRole('banner'),
    nav: screen.getByRole('navigation', { name: 'Folders' }),
    rows,
    row: rows[1], // the one with the long subject
    avatar: within(rows[1]).getByTestId('avatar'),
    text: within(rows[1]).getByTestId('text'),
    subject: within(rows[1]).getByTestId('subject'),
    time: rows[1].querySelector('time'),
  };
}

const rect = (el) => el.getBoundingClientRect();

describe('38 · Tailwind flexbox: inbox', () => {
  test('header: one row, vertically centred, spread to both ends, 16px gap', () => {
    const { header } = setup();
    const s = style(header);
    expect(s.display).toBe('flex');
    expect(s.alignItems).toBe('center');
    expect(s.justifyContent).toBe('space-between');
    expect(s.columnGap).toBe('16px');
  });

  test('header: 12px × 24px padding and a 1px slate-200 bottom border', async () => {
    const { header } = setup();
    const s = style(header);
    expect([s.paddingTop, s.paddingRight, s.paddingBottom, s.paddingLeft]).toEqual(['12px', '24px', '12px', '24px']);
    expect(s.borderBottomWidth).toBe('1px');
    expect(s.borderBottomColor).toBe(await expected('border-slate-200', 'borderBottomColor'));
  });

  test('nav: links in a row, 24px apart', () => {
    const { nav } = setup();
    expect(style(nav).display).toBe('flex');
    expect(style(nav).columnGap).toBe('24px');
  });

  test('rows: flex, vertically centred, 12px gap and padding, separated by 1px slate-100 lines', async () => {
    const { rows } = setup();
    const s = style(rows[0]);
    expect(s.display).toBe('flex');
    expect(s.alignItems).toBe('center');
    expect(s.columnGap).toBe('12px');
    expect(s.paddingTop).toBe('12px');
    expect(s.paddingLeft).toBe('12px');
    const line = await expected('border-slate-100', 'borderTopColor');
    const between = (above, below) =>
      (style(above).borderBottomWidth === '1px' && style(above).borderBottomColor === line) ||
      (style(below).borderTopWidth === '1px' && style(below).borderTopColor === line);
    expect(between(rows[0], rows[1])).toBe(true);
    expect(between(rows[1], rows[2])).toBe(true);
  });

  test('avatar: 40×40 indigo circle with the initial centred in it', async () => {
    const { avatar } = setup();
    const s = style(avatar);
    expect(s.width).toBe('40px');
    expect(s.height).toBe('40px');
    expect(s.borderTopLeftRadius).toBe(await expected('rounded-full', 'borderTopLeftRadius'));
    expect(s.backgroundColor).toBe(await expected('bg-indigo-100', 'backgroundColor'));
    expect(s.color).toBe(await expected('text-indigo-700', 'color'));
    const range = document.createRange();
    range.selectNodeContents(avatar);
    const letter = range.getBoundingClientRect();
    const box = rect(avatar);
    expect(Math.abs(letter.left + letter.width / 2 - (box.left + box.width / 2))).toBeLessThan(1.5);
    expect(Math.abs(letter.top + letter.height / 2 - (box.top + box.height / 2))).toBeLessThan(1.5);
  });

  test('sender and subject: 14px; sender semibold slate-900, subject slate-600', async () => {
    const { text, subject } = setup();
    const sender = text.firstElementChild;
    expect(style(sender).fontSize).toBe('14px');
    expect(style(sender).fontWeight).toBe('600');
    expect(style(sender).color).toBe(await expected('text-slate-900', 'color'));
    expect(style(subject).fontSize).toBe('14px');
    expect(style(subject).color).toBe(await expected('text-slate-600', 'color'));
  });

  test('time: 12px slate-500, on one line, at the right edge of the row', async () => {
    const { row, time } = setup();
    const s = style(time);
    expect(s.fontSize).toBe('12px');
    expect(s.color).toBe(await expected('text-slate-500', 'color'));
    expect(s.whiteSpace).toBe('nowrap');
    expect(Math.abs(rect(time).right - (rect(row).right - px(style(row).paddingRight)))).toBeLessThan(1);
  });

  test('the text takes all the space between the avatar and the time', () => {
    const { text, time } = setup();
    expect(Math.abs(rect(time).left - rect(text).right - 12)).toBeLessThan(1);
  });

  test('the avatar is not allowed to shrink (flex-shrink 0, or a 40px minimum width)', () => {
    const { avatar } = setup();
    const s = style(avatar);
    expect(s.flexShrink === '0' || px(s.minWidth) >= 40).toBe(true);
  });

  test('on a 320px screen: the avatar keeps its size, the subject is cut off with …, nothing overflows', async () => {
    const { row, avatar, subject, time } = setup();
    await viewport(320);
    expect(rect(avatar).width).toBe(40);
    const s = style(subject);
    expect(s.overflow).toBe('hidden');
    expect(s.textOverflow).toBe('ellipsis');
    expect(s.whiteSpace).toBe('nowrap');
    expect(subject.scrollWidth).toBeGreaterThan(subject.clientWidth);
    expect(row.scrollWidth).toBeLessThanOrEqual(row.clientWidth);
    expect(rect(time).right).toBeLessThanOrEqual(rect(row).right + 0.5);
  });
});
