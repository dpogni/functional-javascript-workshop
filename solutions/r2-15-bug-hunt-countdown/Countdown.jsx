import { useEffect, useState } from 'react';

export default function Countdown({ from = 10, interval = 1000 }) {
  const [remaining, setRemaining] = useState(from);
  const [running, setRunning] = useState(true);
  const finished = remaining === 0;

  useEffect(() => {
    // Nothing to do while paused or after reaching zero.
    if (!running || finished) return undefined;
    // Fix 1: updater, so the callback never reads a stale `remaining`.
    const id = setInterval(() => setRemaining((r) => Math.max(0, r - 1)), interval);
    // Fix 2: clean up on pause, finish, interval change and unmount.
    return () => clearInterval(id);
    // Fix 3: honest dependencies.
  }, [running, finished, interval]);

  return (
    <div>
      <p data-testid="remaining">{finished ? 'Done!' : remaining}</p>
      <button onClick={() => setRunning((r) => !r)}>{running ? 'Pause' : 'Resume'}</button>
    </div>
  );
}
