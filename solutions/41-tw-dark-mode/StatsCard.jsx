// Styled with the project's theme tokens (reference solution).
// Semantic tokens (surface, ink, muted, line) switch themselves in dark mode;
// only the brand-colored parts need explicit dark: variants.

const STATS = [
  { label: 'Visitors', value: '12,480' },
  { label: 'Sign-ups', value: '342' },
  { label: 'Conversion', value: '2.74%' },
];

export default function StatsCard({ stats = STATS }) {
  return (
    <section
      aria-labelledby="stats-title"
      className="max-w-sm rounded-card border border-line bg-surface p-6 text-ink shadow-card"
    >
      <header className="flex items-center justify-between">
        <h2 id="stats-title" className="font-display text-lg font-semibold">
          This week
        </h2>
        <span className="rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-medium text-brand-700 dark:bg-brand-500/20 dark:text-brand-300">
          Live
        </span>
      </header>
      <dl className="mt-4 divide-y divide-line">
        {stats.map((s) => (
          <div key={s.label} className="flex justify-between py-3">
            <dt className="text-sm text-muted">{s.label}</dt>
            <dd className="font-semibold tabular-nums">{s.value}</dd>
          </div>
        ))}
      </dl>
      <button
        type="button"
        className="mt-4 w-full rounded-md bg-brand-600 px-4 py-2 font-medium text-white hover:bg-brand-700 dark:bg-brand-500 dark:hover:bg-brand-600"
      >
        View report
      </button>
    </section>
  );
}
