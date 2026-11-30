// TODO: build this pricing section with Tailwind (see README.md).
// Conditional classes: import { clsx } from 'clsx' or { twMerge } from 'tailwind-merge' if you like.

const PLANS = [
  {
    id: 'starter',
    name: 'Starter',
    price: 0,
    blurb: 'For side projects and trying things out.',
    features: ['1 project', 'Community support'],
    cta: 'Start free',
  },
  {
    id: 'pro',
    name: 'Pro',
    price: 29,
    blurb: 'For growing teams shipping every week.',
    features: ['Unlimited projects', 'Priority support', 'Usage analytics', 'Custom domains'],
    cta: 'Start trial',
    popular: true,
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: 99,
    blurb: 'For organisations with security needs.',
    features: ['Single sign-on', 'Audit logs', 'Dedicated manager'],
    cta: 'Contact sales',
  },
];

function Check() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" data-testid="check">
      <path fill="currentColor" d="M7.6 13.2 4.4 10l-1.2 1.2 4.4 4.4 9.2-9.2-1.2-1.2z" />
    </svg>
  );
}

export default function Pricing({ plans = PLANS }) {
  return (
    <section aria-labelledby="pricing-title">
      <h2 id="pricing-title">Pricing</h2>
      <p>Simple plans that grow with you.</p>

      <ul aria-label="Plans">
        {plans.map((plan) => (
          <li key={plan.id} aria-label={plan.name}>
            {plan.popular && <span>Most popular</span>}
            <h3>{plan.name}</h3>
            <p>{plan.blurb}</p>
            <p data-testid="price">
              <span>${plan.price}</span>
              <span>/month</span>
            </p>
            <ul aria-label={`${plan.name} features`}>
              {plan.features.map((feature) => (
                <li key={feature}>
                  <Check />
                  {feature}
                </li>
              ))}
            </ul>
            <a href={`#signup-${plan.id}`}>{plan.cta}</a>
          </li>
        ))}
      </ul>
    </section>
  );
}
