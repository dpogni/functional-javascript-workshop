import { render, screen, fireEvent } from '@testing-library/react';
import Button from '@ex/42-tw-react-variants/Button.jsx';
import { setupTailwind, setState, style, expected } from './tw.js';

// Classes a parent component elsewhere in the app passes in (Tailwind scans
// the whole project, so these exist too).
beforeEach(() => setupTailwind({ alsoScan: 'px-8 bg-emerald-600 w-full' }));

const button = (name = 'Save') => screen.getByRole('button', { name });
const classes = (el) => el.className.split(/\s+/).filter(Boolean);

describe('42 · Tailwind + React: Button variants', () => {
  test('defaults: primary, md: indigo-600 / white, 40px tall, 16px side padding, 14px medium text', async () => {
    render(<Button>Save</Button>);
    const s = style(button());
    expect(s.backgroundColor).toBe(await expected('bg-indigo-600', 'backgroundColor'));
    expect(s.color).toBe(await expected('text-white', 'color'));
    expect(s.height).toBe('40px');
    expect(s.paddingLeft).toBe('16px');
    expect(s.paddingRight).toBe('16px');
    expect(s.fontSize).toBe('14px');
    expect(s.fontWeight).toBe('500');
  });

  test('every button: inline-flex, centred content, 8px gap, 6px corners', () => {
    render(<Button variant="ghost">Save</Button>);
    const s = style(button());
    expect(s.display).toBe('inline-flex');
    expect(s.alignItems).toBe('center');
    expect(s.justifyContent).toBe('center');
    expect(s.columnGap).toBe('8px');
    expect(s.borderTopLeftRadius).toBe('6px');
  });

  test('primary hover: indigo-700', async () => {
    render(<Button>Save</Button>);
    setState(button(), 'hover');
    expect(style(button()).backgroundColor).toBe(await expected('bg-indigo-700', 'backgroundColor'));
  });

  test('secondary: white, slate-900 text, 1px slate-300 border, slate-50 on hover', async () => {
    render(<Button variant="secondary">Save</Button>);
    const s = style(button());
    expect(s.backgroundColor).toBe(await expected('bg-white', 'backgroundColor'));
    expect(s.color).toBe(await expected('text-slate-900', 'color'));
    expect(s.borderTopWidth).toBe('1px');
    expect(s.borderTopColor).toBe(await expected('border-slate-300', 'borderTopColor'));
    setState(button(), 'hover');
    expect(style(button()).backgroundColor).toBe(await expected('bg-slate-50', 'backgroundColor'));
  });

  test('danger: red-600 / white, red-700 on hover', async () => {
    render(<Button variant="danger">Save</Button>);
    expect(style(button()).backgroundColor).toBe(await expected('bg-red-600', 'backgroundColor'));
    expect(style(button()).color).toBe(await expected('text-white', 'color'));
    setState(button(), 'hover');
    expect(style(button()).backgroundColor).toBe(await expected('bg-red-700', 'backgroundColor'));
  });

  test('ghost: transparent, slate-700 text, slate-100 on hover', async () => {
    render(<Button variant="ghost">Save</Button>);
    expect(style(button()).backgroundColor).toBe('rgba(0, 0, 0, 0)');
    expect(style(button()).color).toBe(await expected('text-slate-700', 'color'));
    setState(button(), 'hover');
    expect(style(button()).backgroundColor).toBe(await expected('bg-slate-100', 'backgroundColor'));
  });

  test('sizes: sm 32px / 12px / 14px, lg 48px / 24px / 16px', () => {
    render(
      <>
        <Button size="sm">Small</Button>
        <Button size="lg">Large</Button>
      </>
    );
    const sm = style(button('Small'));
    expect([sm.height, sm.paddingLeft, sm.fontSize]).toEqual(['32px', '12px', '14px']);
    const lg = style(button('Large'));
    expect([lg.height, lg.paddingLeft, lg.fontSize]).toEqual(['48px', '24px', '16px']);
  });

  test('className from the parent is added, and wins any conflict', async () => {
    render(
      <>
        <Button className="px-8">Wide</Button>
        <Button className="bg-emerald-600">Green</Button>
        <Button className="w-full">Full</Button>
      </>
    );
    expect(style(button('Wide')).paddingLeft).toBe('32px');
    expect(classes(button('Wide'))).not.toContain('px-4');
    expect(style(button('Green')).backgroundColor).toBe(await expected('bg-emerald-600', 'backgroundColor'));
    expect(classes(button('Green'))).not.toContain('bg-indigo-600');
    expect(button('Full').getBoundingClientRect().width).toBe(document.body.getBoundingClientRect().width);
    expect(classes(button('Full'))).not.toContain('undefined');
  });

  test('no className: no stray "undefined" class', () => {
    render(<Button>Save</Button>);
    expect(classes(button())).not.toContain('undefined');
  });

  test('type defaults to "button" (not submit), but can be overridden; other props pass through', () => {
    const onClick = vi.fn();
    render(
      <>
        <Button onClick={onClick} aria-describedby="hint">
          Save
        </Button>
        <Button type="submit">Send</Button>
      </>
    );
    expect(button()).toHaveAttribute('type', 'button');
    expect(button('Send')).toHaveAttribute('type', 'submit');
    expect(button()).toHaveAttribute('aria-describedby', 'hint');
    fireEvent.click(button());
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  test('disabled: half opacity, not-allowed cursor, no hover change', async () => {
    render(<Button disabled>Save</Button>);
    expect(style(button()).opacity).toBe('0.5');
    expect(style(button()).cursor).toBe('not-allowed');
    setState(button(), 'hover');
    expect(style(button()).backgroundColor).toBe(await expected('bg-indigo-600', 'backgroundColor'));
  });

  test('keyboard focus: 2px indigo-500 ring with a 2px offset', async () => {
    render(<Button variant="secondary">Save</Button>);
    setState(button(), 'focus-visible');
    expect(style(button()).boxShadow).toBe(await expected('ring-2 ring-indigo-500 ring-offset-2', 'boxShadow'));
  });
});
