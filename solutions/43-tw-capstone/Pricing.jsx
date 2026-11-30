import { clsx } from 'clsx';

// Pricing section built with Tailwind (reference solution).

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
    <svg viewBox="0 0 20 20" aria-hidden="true" data-testid="check" className="size-5 shrink-0 text-indigo-600">
      <path fill="currentColor" d="M7.6 13.2 4.4 10l-1.2 1.2 4.4 4.4 9.2-9.2-1.2-1.2z" />
    </svg>
  );
}

export default function Pricing({ plans = PLANS }) {
  return (
    <section aria-labelledby="pricing-title" className="mx-auto max-w-5xl px-4 py-16">
      <h2 id="pricing-title" className="text-center text-3xl font-bold text-slate-900 md:text-4xl dark:text-white">
        Pricing
      </h2>
      <p className="mt-2 text-center text-lg text-slate-600 dark:text-slate-400">Simple plans that grow with you.</p>

      <ul aria-label="Plans" className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
        {plans.map((plan) => (
          <li
            key={plan.id}
            aria-label={plan.name}
            className={clsx(
              'relative flex flex-col rounded-2xl border border-slate-200 bg-white p-8 transition-transform hover:-translate-y-1 dark:border-slate-800 dark:bg-slate-900',
              plan.popular && 'shadow-lg ring-2 ring-indigo-600'
            )}
          >
            {plan.popular && (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-indigo-600 px-3 py-1 text-xs font-semibold text-white">
                Most popular
              </span>
            )}
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{plan.name}</h3>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{plan.blurb}</p>
            <p data-testid="price" className="mt-6 flex items-baseline gap-1">
              <span className="text-4xl font-bold text-slate-900 dark:text-white">${plan.price}</span>
              <span className="text-sm text-slate-500">/month</span>
            </p>
            <ul aria-label={`${plan.name} features`} className="mt-6 flex-1 space-y-3">
              {plan.features.map((feature) => (
                <li key={feature} className="flex gap-2 text-sm text-slate-700 dark:text-slate-300">
                  <Check />
                  {feature}
                </li>
              ))}
            </ul>
            <a
              href={`#signup-${plan.id}`}
              className={clsx(
                'mt-8 block rounded-lg py-2.5 text-center font-semibold',
                plan.popular
                  ? 'bg-indigo-600 text-white hover:bg-indigo-500'
                  : 'bg-indigo-50 text-indigo-700 hover:bg-indigo-100'
              )}
            >
              {plan.cta}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
