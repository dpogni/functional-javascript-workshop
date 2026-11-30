import { render, screen } from '@testing-library/react';
import ProductPage from '@ex/39-tw-responsive/ProductPage.jsx';
import { setupTailwind, viewport, style, expected, gridColumns, centerX } from './tw.js';

beforeEach(() => setupTailwind());

function setup() {
  render(<ProductPage />);
  return {
    page: screen.getByTestId('page'),
    nav: screen.getByRole('navigation', { name: 'Main', hidden: true }),
    menu: screen.getByText('Menu', { selector: 'button' }),
    heading: screen.getByRole('heading', { level: 1 }),
    grid: screen.getByRole('list', { name: 'Products' }),
    image: screen.getAllByTestId('image')[0],
  };
}

describe('39 · Tailwind responsive: product page', () => {
  test('product grid: 1 → 2 → 3 → 4 columns at sm, lg and xl', async () => {
    const { grid } = setup();
    expect(style(grid).display).toBe('grid');
    const at = async (width) => {
      await viewport(width);
      return gridColumns(grid);
    };
    expect(await at(375)).toBe(1);
    expect(await at(639)).toBe(1);
    expect(await at(640)).toBe(2);
    expect(await at(1023)).toBe(2);
    expect(await at(1024)).toBe(3);
    expect(await at(1280)).toBe(4);
  });

  test('product grid: 16px gaps, 24px from md', async () => {
    const { grid } = setup();
    await viewport(375);
    expect(style(grid).rowGap).toBe('16px');
    await viewport(640);
    expect(style(grid).columnGap).toBe('16px');
    await viewport(768);
    expect(style(grid).rowGap).toBe('24px');
    expect(style(grid).columnGap).toBe('24px');
  });

  test('heading: bold, 24px on phones, 30px from md', async () => {
    const { heading } = setup();
    await viewport(375);
    expect(style(heading).fontSize).toBe('24px');
    expect(style(heading).fontWeight).toBe('700');
    await viewport(768);
    expect(style(heading).fontSize).toBe('30px');
  });

  test('nav: hidden on phones, a row of links 24px apart from md', async () => {
    const { nav } = setup();
    await viewport(375);
    expect(style(nav).display).toBe('none');
    await viewport(767);
    expect(style(nav).display).toBe('none');
    await viewport(768);
    expect(style(nav).display).toBe('flex');
    expect(style(nav).columnGap).toBe('24px');
  });

  test('Menu button: shown on phones, hidden from md', async () => {
    const { menu } = setup();
    await viewport(375);
    expect(style(menu).display).not.toBe('none');
    await viewport(768);
    expect(style(menu).display).toBe('none');
  });

  test('page: 16px side padding, 32px from lg', async () => {
    const { page } = setup();
    await viewport(375);
    expect(style(page).paddingLeft).toBe('16px');
    expect(style(page).paddingRight).toBe('16px');
    await viewport(1024);
    expect(style(page).paddingLeft).toBe('32px');
  });

  test('page: at most 1152px wide, centred on wide screens', async () => {
    const { page } = setup();
    await viewport(1440);
    expect(page.getBoundingClientRect().width).toBe(1152);
    expect(Math.abs(centerX(page) - centerX(document.body))).toBeLessThan(1);
  });

  test('image placeholder: square, 8px corners, slate-200', async () => {
    const { image } = setup();
    for (const width of [375, 1024]) {
      await viewport(width);
      const r = image.getBoundingClientRect();
      expect(r.width).toBeGreaterThan(0);
      expect(Math.abs(r.width - r.height)).toBeLessThan(1);
    }
    expect(style(image).borderTopLeftRadius).toBe('8px');
    expect(style(image).backgroundColor).toBe(await expected('bg-slate-200', 'backgroundColor'));
  });
});
