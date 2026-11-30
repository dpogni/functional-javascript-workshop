import { render, screen } from '@testing-library/react';
import AccountSettings from '@ex/40-tw-states/AccountSettings.jsx';
import { setupTailwind, style, expected, setState } from './tw.js';

beforeEach(() => setupTailwind());

function setup(props = {}) {
  const utils = render(<AccountSettings {...props} />);
  return {
    ...utils,
    input: screen.getByLabelText('Email'),
    error: screen.getByText('Enter a valid email address.'),
    button: screen.getByRole('button', { name: 'Save changes' }),
    card: screen.getByTestId('card'),
    title: screen.getByRole('heading', { name: 'Billing' }),
    arrow: screen.getByTestId('arrow'),
  };
}

describe('40 · Tailwind states: account settings', () => {
  test('input: full width, 1px slate-300 border, 6px corners, 8px × 12px padding', async () => {
    const { input } = setup();
    const s = style(input);
    expect(s.display).toBe('block');
    expect(input.getBoundingClientRect().width).toBe(input.parentElement.getBoundingClientRect().width);
    expect(s.borderTopWidth).toBe('1px');
    expect(s.borderTopColor).toBe(await expected('border-slate-300', 'borderTopColor'));
    expect(s.borderTopLeftRadius).toBe('6px');
    expect([s.paddingTop, s.paddingLeft]).toEqual(['8px', '12px']);
  });

  test('input focused: indigo-500 border and a 2px indigo-200 ring', async () => {
    const { input } = setup();
    setState(input, 'focus');
    expect(style(input).borderTopColor).toBe(await expected('border-indigo-500', 'borderTopColor'));
    expect(style(input).boxShadow).toBe(await expected('ring-2 ring-indigo-200', 'boxShadow'));
  });

  test('input invalid (aria-invalid="true"): red-500 border', async () => {
    const { input, rerender } = setup();
    expect(style(input).borderTopColor).toBe(await expected('border-slate-300', 'borderTopColor'));
    rerender(<AccountSettings emailInvalid />);
    expect(style(input).borderTopColor).toBe(await expected('border-red-500', 'borderTopColor'));
  });

  test('error message: always in the page, but only displayed while the input is invalid', async () => {
    const { error, rerender } = setup();
    expect(style(error).display).toBe('none');
    rerender(<AccountSettings emailInvalid />);
    expect(screen.getByText('Enter a valid email address.')).toBe(error);
    expect(style(error).display).not.toBe('none');
    expect(style(error).color).toBe(await expected('text-red-600', 'color'));
    rerender(<AccountSettings />);
    expect(style(error).display).toBe('none');
  });

  test('button: indigo-600, darker on hover (700) and when pressed (800)', async () => {
    const { button } = setup();
    expect(style(button).backgroundColor).toBe(await expected('bg-indigo-600', 'backgroundColor'));
    expect(style(button).color).toBe(await expected('text-white', 'color'));
    setState(button, 'hover');
    expect(style(button).backgroundColor).toBe(await expected('bg-indigo-700', 'backgroundColor'));
    setState(button, 'active');
    expect(style(button).backgroundColor).toBe(await expected('bg-indigo-800', 'backgroundColor'));
  });

  test('button with keyboard focus: 2px indigo-500 ring, 2px away from the button', async () => {
    const { button } = setup();
    expect(style(button).boxShadow).toBe('none');
    setState(button, 'focus-visible');
    expect(style(button).boxShadow).toBe(await expected('ring-2 ring-indigo-500 ring-offset-2', 'boxShadow'));
  });

  test('button disabled: half opacity, not-allowed cursor, and hovering changes nothing', async () => {
    const { button } = setup({ saving: true });
    expect(button).toBeDisabled();
    expect(style(button).opacity).toBe('0.5');
    expect(style(button).cursor).toBe('not-allowed');
    setState(button, 'hover');
    expect(style(button).backgroundColor).toBe(await expected('bg-indigo-600', 'backgroundColor'));
  });

  test('card hovered: title underlined, arrow slides 4px right (with a transition)', async () => {
    const { card, title, arrow } = setup();
    expect(style(title).textDecorationLine).toBe('none');
    expect(['none', '0px']).toContain(style(arrow).translate);
    expect(style(arrow).display).toBe('inline-block');
    expect(style(arrow).transitionProperty).toMatch(/translate|transform|all/);
    setState(card, 'hover');
    expect(style(title).textDecorationLine).toBe('underline');
    expect(style(arrow).translate).toBe(await expected('translate-x-1', 'translate'));
  });
});
