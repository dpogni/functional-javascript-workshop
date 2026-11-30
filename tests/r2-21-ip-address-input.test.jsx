import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import IpInput from '@ex/r2-21-ip-address-input/IpInput.jsx';

const box = (n) => screen.getByLabelText(`Octet ${n} of 4`);
const values = () => [1, 2, 3, 4].map((n) => box(n).value).join('|');

function setup() {
  const user = userEvent.setup();
  const onComplete = vi.fn();
  render(<IpInput onComplete={onComplete} />);
  return { user, onComplete };
}

describe('21 · Segmented IP address input', () => {
  test('renders four labelled boxes', () => {
    setup();
    expect(screen.getAllByRole('textbox')).toHaveLength(4);
    expect(box(4)).toBeInTheDocument();
  });

  test('three digits advance to the next box', async () => {
    const { user } = setup();
    await user.click(box(1));
    await user.keyboard('192');
    expect(box(1)).toHaveValue('192');
    expect(box(2)).toHaveFocus();
  });

  test('a dot advances (and is not inserted); an empty box ignores it', async () => {
    const { user } = setup();
    await user.click(box(1));
    await user.keyboard('.');
    expect(box(1)).toHaveFocus();
    await user.keyboard('10.0.');
    expect(values()).toBe('10|0||');
    expect(box(3)).toHaveFocus();
  });

  test('non-digits are ignored and values above 255 are rejected', async () => {
    const { user } = setup();
    await user.click(box(1));
    await user.keyboard('2a5');
    expect(box(1)).toHaveValue('25');
    await user.keyboard('6');
    expect(box(1)).toHaveValue('25');
    expect(box(1)).toHaveFocus();
    await user.keyboard('5');
    expect(box(1)).toHaveValue('255');
  });

  test('typing a full address calls onComplete with a normalised string', async () => {
    const { user, onComplete } = setup();
    await user.click(box(1));
    await user.keyboard('192168010.7');
    expect(values()).toBe('192|168|010|7');
    expect(onComplete).toHaveBeenLastCalledWith('192.168.10.7');
  });

  test('Backspace in an empty box goes back and deletes a digit', async () => {
    const { user } = setup();
    await user.click(box(1));
    await user.keyboard('10.');
    expect(box(2)).toHaveFocus();
    await user.keyboard('{Backspace}');
    expect(box(1)).toHaveFocus();
    expect(values()).toBe('1|||');
  });

  test('arrows move between boxes only at the edges', async () => {
    const { user } = setup();
    await user.click(box(1));
    await user.keyboard('12.34');
    await user.keyboard('{ArrowLeft}');
    expect(box(2)).toHaveFocus();
    await user.keyboard('{ArrowLeft}{ArrowLeft}');
    expect(box(1)).toHaveFocus();
    await user.keyboard('{ArrowRight}{ArrowRight}');
    expect(box(2)).toHaveFocus();
  });

  test('pasting a full address fills every box; invalid pastes are ignored', async () => {
    const { user, onComplete } = setup();
    await user.click(box(2));
    await user.paste('10.0.300.1');
    expect(values()).toBe('|||');
    await user.paste('192.168.0.1');
    expect(values()).toBe('192|168|0|1');
    expect(onComplete).toHaveBeenLastCalledWith('192.168.0.1');
  });
});
