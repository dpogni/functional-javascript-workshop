// TODO: style this card with the project's theme tokens and dark mode (see README.md).
// The theme is in theme.css (read-only tab).

const STATS = [
  { label: 'Visitors', value: '12,480' },
  { label: 'Sign-ups', value: '342' },
  { label: 'Conversion', value: '2.74%' },
];

export default function StatsCard({ stats = STATS }) {
  return (
    <section aria-labelledby="stats-title">
      <header>
        <h2 id="stats-title">This week</h2>
        <span>Live</span>
      </header>
      <dl>
        {stats.map((s) => (
          <div key={s.label}>
            <dt>{s.label}</dt>
            <dd>{s.value}</dd>
          </div>
        ))}
      </dl>
      <button type="button">View report</button>
    </section>
  );
}
