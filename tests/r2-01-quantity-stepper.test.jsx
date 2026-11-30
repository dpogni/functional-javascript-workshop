import { act, render, screen, fireEvent } from '@testing-library/react';
import QuantityStepper from '@ex/r2-01-quantity-stepper/QuantityStepper.jsx';

const quantity = () => screen.getByTestId('quantity').textContent.trim();
const dec = () => screen.getByRole('button', { name: 'Decrease quantity' });
const inc = () => screen.getByRole('button', { name: 'Increase quantity' });

describe('1 · Quantity stepper', () => {
  test('starts at initial (default 1)', () => {
    const { unmount } = render(<QuantityStepper />);
    expect(quantity()).toBe('1');
    unmount();
    render(<QuantityStepper initial={4} />);
    expect(quantity()).toBe('4');
  });

  test('increase and decrease change it by 1', () => {
    render(<QuantityStepper initial={3} />);
    fireEvent.click(inc());
    fireEvent.click(inc());
    expect(quantity()).toBe('5');
    fireEvent.click(dec());
    expect(quantity()).toBe('4');
  });

  test('Decrease is disabled at min, Increase at max', () => {
    render(<QuantityStepper initial={1} min={1} max={2} />);
    expect(dec()).toBeDisabled();
    expect(inc()).toBeEnabled();
    fireEvent.click(inc());
    expect(inc()).toBeDisabled();
    expect(dec()).toBeEnabled();
  });

  test('Reset returns to initial', () => {
    render(<QuantityStepper initial={2} />);
    fireEvent.click(inc());
    fireEvent.click(inc());
    fireEvent.click(screen.getByRole('button', { name: 'Reset' }));
    expect(quantity()).toBe('2');
  });

  test('batched clicks all count', () => {
    render(<QuantityStepper initial={1} />);
    const button = inc();
    act(() => {
      button.click();
      button.click();
      button.click();
    });
    expect(quantity()).toBe('4');
  });

  test('batched clicks never pass the bounds', () => {
    render(<QuantityStepper initial={9} max={10} />);
    const up = inc();
    act(() => {
      up.click();
      up.click();
      up.click();
    });
    expect(quantity()).toBe('10');
    const down = dec();
    act(() => {
      for (let i = 0; i < 15; i++) down.click();
    });
    expect(quantity()).toBe('1');
  });
});
