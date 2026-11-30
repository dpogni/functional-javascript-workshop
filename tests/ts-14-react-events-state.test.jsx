import { render, screen, fireEvent, renderHook, act } from '@testing-library/react';
import { SignupForm, isPlan } from '@ex/ts-14-react-events-state/SignupForm.tsx';
import { typeChecker } from './ts.js';

const { fileCompiles, compiles, code, rawCode } = typeChecker('ts-14-react-events-state', 'SignupForm.tsx');

describe('14 · Typing state & events: signup form', () => {
  test('your file compiles under strict mode', () => fileCompiles());
  test('Plan, SignupData and isPlan', () =>
    compiles(`
      import { isPlan, PLANS, type Plan, type SignupData } from './SignupForm';
      type _1 = Expect<Equal<Plan, 'free' | 'pro' | 'team'>>;
      type _2 = Expect<Equal<SignupData, { email: string; plan: Plan; seats: number }>>;
      type _3 = Expect<Equal<typeof isPlan, (value: string) => value is Plan>>;
      type _4 = Expect<Equal<(typeof PLANS)[number], Plan>>;
    `)
  );

  test('SignupForm props: onSubmit gets SignupData, initialPlan is optional', () =>
    compiles(`
      import { SignupForm, type SignupData, type SignupFormProps } from './SignupForm';
      type _1 = Expect<Equal<SignupFormProps['onSubmit'], (data: SignupData) => void>>;
      const a = <SignupForm onSubmit={(data) => { type _2 = Expect<Equal<typeof data, SignupData>>; }} />;
      const b = <SignupForm initialPlan="team" onSubmit={() => {}} />;
      // @ts-expect-error onSubmit is required
      const c = <SignupForm />;
      // @ts-expect-error not a plan
      const d = <SignupForm initialPlan="enterprise" onSubmit={() => {}} />;
    `)
  );

  test('no any, and no `as` casts', async () => {
    const source = await code();
    expect(source).not.toMatch(/\bany\b/);
    expect(source).not.toMatch(/\bas\s+(?!const\b)\w/);
  });

  test('submits the data; seats only count on the team plan', () => {
    const onSubmit = vi.fn();
    render(<SignupForm onSubmit={onSubmit} />);
    fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'ada@example.com' } });
    fireEvent.click(screen.getByRole('button', { name: 'Sign up' }));
    expect(onSubmit).toHaveBeenLastCalledWith({ email: 'ada@example.com', plan: 'free', seats: 1 });
    fireEvent.change(screen.getByLabelText('Plan'), { target: { value: 'team' } });
    fireEvent.change(screen.getByLabelText('Seats'), { target: { value: '5' } });
    fireEvent.click(screen.getByRole('button', { name: 'Sign up' }));
    expect(onSubmit).toHaveBeenLastCalledWith({ email: 'ada@example.com', plan: 'team', seats: 5 });
  });

  test('shows an error and does not submit an invalid email', () => {
    const onSubmit = vi.fn();
    render(<SignupForm initialPlan="pro" onSubmit={onSubmit} />);
    expect(screen.getByLabelText('Plan')).toHaveValue('pro');
    fireEvent.click(screen.getByRole('button', { name: 'Sign up' }));
    expect(screen.getByRole('alert')).toHaveTextContent('Enter a valid email');
    expect(onSubmit).not.toHaveBeenCalled();
    expect(isPlan('team')).toBe(true);
    expect(isPlan('enterprise')).toBe(false);
  });
});
