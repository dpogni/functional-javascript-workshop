import { useEffect, useState } from 'react';

// 🐛 This countdown gets stuck at 9. Fix every bug (see README.md).
export default function Countdown({ from = 10, interval = 1000 }) {
  const [remaining, setRemaining] = useState(from);
  const [running, setRunning] = useState(true);

  useEffect(() => {
    if (running) {
      setInterval(() => {
        setRemaining(remaining - 1);
      }, interval);
    }
  }, []);

  return (
    <div>
      <p data-testid="remaining">{remaining === 0 ? 'Done!' : remaining}</p>
      <button onClick={() => setRunning(!running)}>{running ? 'Pause' : 'Resume'}</button>
    </div>
  );
}
