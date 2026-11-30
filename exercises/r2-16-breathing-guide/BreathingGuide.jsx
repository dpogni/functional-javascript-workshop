import { useState } from 'react';

const ORDER = ['inhale', 'hold', 'exhale'];
const LABELS = { inhale: 'Inhale', hold: 'Hold', exhale: 'Exhale' };

export default function BreathingGuide({ durations = { inhale: 4000, hold: 7000, exhale: 8000 } }) {
  const [phase, setPhase] = useState('inhale');

  // TODO: cycle through the phases and count down the seconds (see README.md).

  return (
    <div>
      <p data-testid="phase">{LABELS[phase]}</p>
      <p data-testid="seconds">{durations[phase] / 1000}</p>
    </div>
  );
}
