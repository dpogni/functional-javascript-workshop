import { render, screen, fireEvent } from '@testing-library/react';
import PlanPicker, { PlanOption } from '@ex/r2-04-plan-picker/PlanPicker.jsx';

const PLANS = [
  { id: 'free', name: 'Free', price: 0 },
  { id: 'pro', name: 'Pro', price: 12 },
  { id: 'team', name: 'Team', price: 30 },
];

const option = (name) => screen.getByRole('radio', { name: new RegExp(name) });
const checked = () => screen.getAllByRole('radio').filter((r) => r.getAttribute('aria-checked') === 'true').map((r) => r.textContent);
const summary = () => screen.getByTestId('summary').textContent.trim();

describe('4 · Lifting state up: PlanOption (controlled)', () => {
  test('shows name and price and reflects `selected` in aria-checked', () => {
    const { rerender } = render(<PlanOption name="Pro" price={12} selected={false} onSelect={() => {}} />);
    expect(option('Pro')).toHaveTextContent('$12/mo');
    expect(option('Pro')).toHaveAttribute('aria-checked', 'false');
    rerender(<PlanOption name="Pro" price={12} selected onSelect={() => {}} />);
    expect(option('Pro')).toHaveAttribute('aria-checked', 'true');
  });

  test('calls onSelect and keeps no state of its own', () => {
    const onSelect = vi.fn();
    render(<PlanOption name="Pro" price={12} selected={false} onSelect={onSelect} />);
    fireEvent.click(option('Pro'));
    fireEvent.click(option('Pro'));
    expect(onSelect).toHaveBeenCalledTimes(2);
    expect(option('Pro')).toHaveAttribute('aria-checked', 'false');
  });
});

describe('4 · Lifting state up: PlanPicker (parent owns the selection)', () => {
  test('a labelled radiogroup with nothing selected', () => {
    render(<PlanPicker plans={PLANS} />);
    expect(screen.getByRole('radiogroup', { name: 'Plans' })).toBeInTheDocument();
    expect(checked()).toEqual([]);
    expect(summary()).toBe('No plan selected');
  });

  test('selecting one deselects the others', () => {
    render(<PlanPicker plans={PLANS} />);
    fireEvent.click(option('Pro'));
    fireEvent.click(option('Team'));
    expect(checked()).toHaveLength(1);
    expect(option('Team')).toHaveAttribute('aria-checked', 'true');
    expect(summary()).toBe('Selected: Team');
  });

  test('clicking the selected option keeps it selected', () => {
    render(<PlanPicker plans={PLANS} />);
    fireEvent.click(option('Pro'));
    fireEvent.click(option('Pro'));
    expect(option('Pro')).toHaveAttribute('aria-checked', 'true');
  });

  test('onChange fires with the plan, only when the selection changes', () => {
    const onChange = vi.fn();
    render(<PlanPicker plans={PLANS} onChange={onChange} />);
    fireEvent.click(option('Pro'));
    fireEvent.click(option('Pro'));
    fireEvent.click(option('Free'));
    expect(onChange.mock.calls).toEqual([[PLANS[1]], [PLANS[0]]]);
  });

  test('the summary uses the current plans prop', () => {
    const { rerender } = render(<PlanPicker plans={PLANS} />);
    fireEvent.click(option('Pro'));
    rerender(<PlanPicker plans={PLANS.map((p) => (p.id === 'pro' ? { ...p, name: 'Pro Plus' } : p))} />);
    expect(summary()).toBe('Selected: Pro Plus');
  });
});
