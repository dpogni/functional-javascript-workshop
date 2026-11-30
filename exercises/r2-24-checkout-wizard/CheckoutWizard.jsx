import { useReducer } from 'react';

// TODO: implement the checkout wizard described in README.md

export const initialState = {
  step: 1,
  values: { name: '', address: '', cardNumber: '', expiry: '' },
  placed: false,
};

export function checkoutReducer(state, action) {
  return state;
}

export default function CheckoutWizard({ onPlace }) {
  const [state, dispatch] = useReducer(checkoutReducer, initialState);
  return (
    <section>
      <h1>Checkout</h1>
    </section>
  );
}
