import { useMemo, useState } from 'react';
import { slowRank } from './slowRank.js';

export default function Leaderboard({ players }) {
  const [minScore, setMinScore] = useState(0);
  const [compact, setCompact] = useState(false);

  // Recomputed only when the players or the filter change.
  const ranked = useMemo(() => slowRank(players, minScore), [players, minScore]);

  return (
    <div>
      <label>
        Minimum score <input type="number" value={minScore} onChange={(e) => setMinScore(Number(e.target.value))} />
      </label>
      <label>
        <input type="checkbox" checked={compact} onChange={(e) => setCompact(e.target.checked)} /> Compact
      </label>
      <ol data-testid="ranking" data-compact={String(compact)}>
        {ranked.map((p) => (
          <li key={p.name}>
            {p.name} ({p.score})
          </li>
        ))}
      </ol>
    </div>
  );
}
