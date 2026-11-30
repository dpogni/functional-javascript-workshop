import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import CheckoutWizard, { initialState, checkoutReducer } from '@ex/r2-24-checkout-wizard/CheckoutWizard.jsx';

const VALID = { name: 'Ada Lovelace', address: '12 Analytical St', cardNumber: '4242 4242 4242 4242', expiry: '09/28' };
const at = (step, values = {}) => ({ ...initialState, step, values: { ...initialState.values, ...values } });
const deepFreeze = (o) => {
  Object.values(o).forEach((v) => v && typeof v === 'object' && deepFreeze(v));
  return Object.freeze(o);
};
const r = (state, action) => checkoutReducer(deepFreeze(state), action);

describe('24 · Checkout wizard (reducer)', () => {
  test('CHANGE is immutable', () => {
    const s = deepFreeze(at(1));
    const next = checkoutReducer(s, { type: 'CHANGE', field: 'name', value: 'Ada' });
    expect(next.values.name).toBe('Ada');
    expect(s.values.name).toBe('');
  });

  test('NEXT is guarded by each step\'s rules', () => {
    expect(r(at(1, { name: 'Ada', address: ' ' }), { type: 'NEXT' }).step).toBe(1);
    expect(r(at(1, VALID), { type: 'NEXT' }).step).toBe(2);
    for (const bad of [{ cardNumber: '4242 4242 4242 424' }, { cardNumber: '4242-4242-4242-4242' }, { expiry: '13/28' }, { expiry: '9/28' }]) {
      expect(r(at(2, { ...VALID, ...bad }), { type: 'NEXT' }).step).toBe(2);
    }
    expect(r(at(2, { ...VALID, cardNumber: '4242424242424242' }), { type: 'NEXT' }).step).toBe(3);
    expect(r(at(3, VALID), { type: 'NEXT' }).step).toBe(3);
  });

  test('BACK and GO_TO only move backwards', () => {
    expect(r(at(1, VALID), { type: 'BACK' }).step).toBe(1);
    expect(r(at(3, VALID), { type: 'GO_TO', step: 1 }).step).toBe(1);
    expect(r(at(1, VALID), { type: 'GO_TO', step: 3 }).step).toBe(1);
    expect(r(at(3, VALID), { type: 'BACK' }).values).toEqual(VALID);
  });

  test('PLACE only on step 3 with valid values; unknown actions return the same state', () => {
    expect(r(at(3, VALID), { type: 'PLACE' }).placed).toBe(true);
    expect(r(at(2, VALID), { type: 'PLACE' }).placed).toBe(false);
    const s = deepFreeze(at(2, VALID));
    expect(checkoutReducer(s, { type: 'NOPE' })).toBe(s);
  });
});

describe('24 · Checkout wizard (UI)', () => {
  const button = (name) => screen.getByRole('button', { name });
  async function fill(user) {
    await user.type(screen.getByLabelText('Name'), VALID.name);
    await user.type(screen.getByLabelText('Address'), VALID.address);
    await user.click(button('Continue'));
    await user.type(screen.getByLabelText('Card number'), VALID.cardNumber);
    await user.type(screen.getByLabelText('Expiry (MM/YY)'), VALID.expiry);
    await user.click(button('Continue'));
  }

  test('Continue is disabled until each step is valid', async () => {
    const user = userEvent.setup();
    render(<CheckoutWizard />);
    expect(screen.getByText('Step 1 of 3')).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'Shipping' })).toBeInTheDocument();
    expect(button('Continue')).toBeDisabled();
    await user.type(screen.getByLabelText('Name'), 'Ada');
    await user.type(screen.getByLabelText('Address'), 'Somewhere');
    await user.click(button('Continue'));
    expect(screen.getByRole('heading', { level: 2, name: 'Payment' })).toBeInTheDocument();
    await user.type(screen.getByLabelText('Card number'), '4242');
    expect(button('Continue')).toBeDisabled();
  });

  test('review masks the card; Edit jumps back without losing anything', async () => {
    const user = userEvent.setup();
    render(<CheckoutWizard />);
    await fill(user);
    expect(screen.getByRole('heading', { level: 2, name: 'Review' })).toBeInTheDocument();
    expect(screen.getByText('•••• 4242')).toBeInTheDocument();
    expect(document.body).not.toHaveTextContent('4242 4242');
    await user.click(button('Edit shipping'));
    expect(screen.getByLabelText('Address')).toHaveValue(VALID.address);
    await user.click(button('Continue'));
    expect(screen.getByLabelText('Card number')).toHaveValue(VALID.cardNumber);
  });

  test('Place order calls onPlace once and confirms', async () => {
    const user = userEvent.setup();
    const onPlace = vi.fn();
    render(<CheckoutWizard onPlace={onPlace} />);
    await fill(user);
    await user.click(button('Place order'));
    expect(onPlace).toHaveBeenCalledTimes(1);
    expect(onPlace).toHaveBeenCalledWith(VALID);
    expect(screen.getByText('Order placed!')).toBeInTheDocument();
  });
});
