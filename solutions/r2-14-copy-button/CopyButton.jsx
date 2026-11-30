import { useEffect, useState } from 'react';

export default function CopyButton({ text, copy = (t) => navigator.clipboard?.writeText(t), duration = 1500 }) {
  // 0 = showing "Copy". Each click bumps it, which restarts the effect.
  const [copies, setCopies] = useState(0);

  useEffect(() => {
    if (copies === 0) return undefined;
    const id = setTimeout(() => setCopies(0), duration);
    return () => clearTimeout(id);
  }, [copies, duration]);

  return (
    <button
      onClick={() => {
        copy(text);
        setCopies((n) => n + 1);
      }}
    >
      {copies > 0 ? 'Copied!' : 'Copy'}
    </button>
  );
}
