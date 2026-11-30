import { useState, type ChangeEvent, type FormEvent } from 'react';

export const PLANS = ['free', 'pro', 'team'] as const;
export type Plan = (typeof PLANS)[number];

// A <select>'s value is a plain string: check it instead of casting.
export function isPlan(value: string): value is Plan {
  return PLANS.some((p) => p === value);
}

export type SignupData = { email: string; plan: Plan; seats: number };

export type SignupFormProps = {
  initialPlan?: Plan;
  onSubmit: (data: SignupData) => void;
};

export function SignupForm({ initialPlan = 'free', onSubmit }: SignupFormProps) {
  const [email, setEmail] = useState('');
  const [plan, setPlan] = useState<Plan>(initialPlan);
  const [seats, setSeats] = useState(1);
  const [error, setError] = useState<string | null>(null);

  function handleEmailChange(e: ChangeEvent<HTMLInputElement>) {
    setEmail(e.target.value);
  }

  function handlePlanChange(e: ChangeEvent<HTMLSelectElement>) {
    if (isPlan(e.target.value)) setPlan(e.target.value);
  }

  function handleSeatsChange(e: ChangeEvent<HTMLInputElement>) {
    setSeats(Number(e.target.value));
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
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
