import { useState } from 'react';

export default function CommandInput({ onRun }) {
  const [history, setHistory] = useState([]);
  const [draft, setDraft] = useState('');
  const [position, setPosition] = useState(null); // null = typing something new

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      const command = draft.trim();
      if (!command) return;
      onRun?.(command);
      setHistory((h) => [...h, command]);
      setDraft('');
      setPosition(null);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length === 0) return;
      const next = position === null ? history.length - 1 : Math.max(0, position - 1);
      setPosition(next);
      setDraft(history[next]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (position === null) return;
      if (position >= history.length - 1) {
        setPosition(null);
        setDraft('');
      } else {
        setPosition(position + 1);
        setDraft(history[position + 1]);
      }
    } else if (e.key === 'Escape') {
      setDraft('');
      setPosition(null);
    }
  };

  return (
    <div>
      <label htmlFor="command">Command</label>{' '}
      <input id="command" value={draft} onChange={(e) => setDraft(e.target.value)} onKeyDown={handleKeyDown} />
      <ol aria-label="History">
        {history.map((command, i) => (
          <li key={i}>{command}</li>
        ))}
      </ol>
    </div>
  );
}
