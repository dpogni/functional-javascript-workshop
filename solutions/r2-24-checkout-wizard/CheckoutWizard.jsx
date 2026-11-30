import { useReducer } from 'react';

export const initialState = {
  step: 1,
  values: { name: '', address: '', cardNumber: '', expiry: '' },
  placed: false,
};

const RULES = {
  1: (v) => v.name.trim() !== '' && v.address.trim() !== '',
  2: (v) => /^\d{16}$/.test(v.cardNumber.replace(/\s/g, '')) && /^(0[1-9]|1[0-2])\/\d{2}$/.test(v.expiry),
  3: () => true,
};
export const validateStep = (step, values) => RULES[step](values);
const allValid = (values) => validateStep(1, values) && validateStep(2, values);

export function checkoutReducer(state, action) {
  switch (action.type) {
    case 'CHANGE':
      return { ...state, values: { ...state.values, [action.field]: action.value } };
    case 'NEXT':
      return state.step < 3 && validateStep(state.step, state.values) ? { ...state, step: state.step + 1 } : state;
    case 'BACK':
      return state.step > 1 ? { ...state, step: state.step - 1 } : state;
    case 'GO_TO':
      return action.step >= 1 && action.step < state.step ? { ...state, step: action.step } : state;
    case 'PLACE':
      return state.step === 3 && allValid(state.values) ? { ...state, placed: true } : state;
    default:
      return state;
  }
}

const TITLES = { 1: 'Shipping', 2: 'Payment', 3: 'Review' };

function Field({ id, label, value, dispatch }) {
  return (
    <p>
      <label htmlFor={id}>{label}</label>{' '}
      <input id={id} value={value} onChange={(e) => dispatch({ type: 'CHANGE', field: id, value: e.target.value })} />
    </p>
  );
}

export default function CheckoutWizard({ onPlace }) {
  const [state, dispatch] = useReducer(checkoutReducer, initialState);
  const { step, values, placed } = state;

  if (placed) return <p>Order placed!</p>;

  const place = () => {
    if (step === 3 && allValid(values)) {
      dispatch({ type: 'PLACE' });
      onPlace?.(values);
    }
  };

  return (
    <div>
      <p>Step {step} of 3</p>
      <h2>{TITLES[step]}</h2>
      {step === 1 && (
        <>
          <Field id="name" label="Name" value={values.name} dispatch={dispatch} />
          <Field id="address" label="Address" value={values.address} dispatch={dispatch} />
        </>
      )}
      {step === 2 && (
        <>
          <Field id="cardNumber" label="Card number" value={values.cardNumber} dispatch={dispatch} />
          <Field id="expiry" label="Expiry (MM/YY)" value={values.expiry} dispatch={dispatch} />
        </>
      )}
      {step === 3 && (
        <div>
          <p>{values.name}</p>
          <p>{values.address}</p>
          <button onClick={() => dispatch({ type: 'GO_TO', step: 1 })}>Edit shipping</button>
          <p>•••• {values.cardNumber.replace(/\s/g, '').slice(-4)}</p>
          <button onClick={() => dispatch({ type: 'GO_TO', step: 2 })}>Edit payment</button>
        </div>
      )}
      {step > 1 && <button onClick={() => dispatch({ type: 'BACK' })}>Back</button>}
      {step < 3 && (
        <button disabled={!validateStep(step, values)} onClick={() => dispatch({ type: 'NEXT' })}>
          Continue
        </button>
      )}
      {step === 3 && <button onClick={place}>Place order</button>}
    </div>
  );
}
