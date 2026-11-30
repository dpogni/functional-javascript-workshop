import { useState } from 'react';

// TODO: type this form (see README.md). It doesn't compile yet.

export const PLANS = ['free', 'pro', 'team'];

export function SignupForm({ initialPlan = 'free', onSubmit }) {
  const [email, setEmail] = useState('');
  const [plan, setPlan] = useState(initialPlan);
  const [seats, setSeats] = useState(1);
  const [error, setError] = useState(null);

  function handleEmailChange(e) {
    setEmail(e.target.value);
  }

  function handlePlanChange(e) {
    setPlan(e.target.value);
  }

  function handleSeatsChange(e) {
    setSeats(Number(e.target.value));
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!email.includes('@')) {
      setError('Enter a valid email');
      return;
    }
    setError(null);
    onSubmit({ email, plan, seats: plan === 'team' ? seats : 1 });
  }

  return (
    <form onSubmit={handleSubmit}>
      <label>
        Email <input value={email} onChange={handleEmailChange} />
      </label>
      <label>
        Plan
        <select value={plan} onChange={handlePlanChange}>
          {PLANS.map((p) => (
            <option key={p} value={p}>
              {p}
            </option>
          ))}
        </select>
      </label>
      {plan === 'team' && (
        <label>
          Seats <input type="number" min={1} value={seats} onChange={handleSeatsChange} />
        </label>
      )}
      {error && <p role="alert">{error}</p>}
      <button type="submit">Sign up</button>
    </form>
  );
}
