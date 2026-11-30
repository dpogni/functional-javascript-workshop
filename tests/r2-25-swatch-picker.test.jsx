import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import SwatchPicker from '@ex/r2-25-swatch-picker/SwatchPicker.jsx';

const COLORS = [
  { name: 'Teal', hex: '#0d9488' },
  { name: 'Coral', hex: '#f87171' },
  { name: 'Slate', hex: '#475569' },
];
const swatch = (name) => screen.getByRole('radio', { name });
const label = () => screen.getByTestId('color-label').textContent.trim();
const group = () => screen.getByRole('radiogroup', { name: 'Color' });

function setup(props = {}) {
  const user = userEvent.setup();
  const onChange = vi.fn();
  render(<SwatchPicker colors={COLORS} onChange={onChange} {...props} />);
  return { user, onChange };
}

describe('25 · Color swatch picker', () => {
  test('a labelled radiogroup of named swatches, nothing picked', () => {
    setup();
    expect(group()).toBeInTheDocument();
    expect(screen.getAllByRole('radio')).toHaveLength(3);
    expect(label()).toBe('Pick a color');
  });

  test('respects initial', () => {
    setup({ initial: 'Coral' });
    expect(swatch('Coral')).toHaveAttribute('aria-checked', 'true');
    expect(label()).toBe('Selected: Coral');
  });

  test('clicking selects and reports; clicking again clears', async () => {
    const { user, onChange } = setup();
    await user.click(swatch('Teal'));
    await user.unhover(group());
    expect(swatch('Teal')).toHaveAttribute('aria-checked', 'true');
    expect(label()).toBe('Selected: Teal');
    await user.click(swatch('Teal'));
    await user.unhover(group());
    expect(swatch('Teal')).toHaveAttribute('aria-checked', 'false');
    expect(label()).toBe('Pick a color');
    expect(onChange.mock.calls).toEqual([['Teal'], [null]]);
  });

  test('hovering previews the name without selecting', async () => {
    const { user, onChange } = setup({ initial: 'Slate' });
    await user.hover(swatch('Coral'));
    expect(label()).toBe('Hover: Coral');
    expect(swatch('Slate')).toHaveAttribute('aria-checked', 'true');
    expect(onChange).not.toHaveBeenCalled();
    await user.unhover(group());
    expect(label()).toBe('Selected: Slate');
  });

  test('works with the keyboard', async () => {
    const { user, onChange } = setup();
    await user.tab();
    await user.tab();
    expect(swatch('Coral')).toHaveFocus();
    await user.keyboard('{Enter}');
    expect(onChange).toHaveBeenCalledWith('Coral');
  });
});
