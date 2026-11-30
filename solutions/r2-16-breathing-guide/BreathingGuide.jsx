import { useEffect, useState } from 'react';

const ORDER = ['inhale', 'hold', 'exhale'];
const LABELS = { inhale: 'Inhale', hold: 'Hold', exhale: 'Exhale' };
const DEFAULT_DURATIONS = { inhale: 4000, hold: 7000, exhale: 8000 };

export default function BreathingGuide({ durations = DEFAULT_DURATIONS }) {
  const [state, setState] = useState({ phase: 'inhale', msLeft: durations.inhale });

  // One 1-second tick at a time: either count down or move to the next phase.
  useEffect(() => {
    const id = setTimeout(() => {
      setState(({ phase, msLeft }) => {
        if (msLeft > 1000) return { phase, msLeft: msLeft - 1000 };
        const next = ORDER[(ORDER.indexOf(phase) + 1) % ORDER.length];
        return { phase: next, msLeft: durations[next] };
      });
    }, 1000);
    return () => clearTimeout(id);
  }, [state, durations]);

  return (
    <div>
      <p data-testid="phase">{LABELS[state.phase]}</p>
      <p data-testid="seconds">{Math.ceil(state.msLeft / 1000)}</p>
    </div>
  );
}
