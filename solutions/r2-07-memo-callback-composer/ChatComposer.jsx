import { memo, useCallback, useState } from 'react';
import { trackRender } from './renderTracker.js';

const EMOJIS = ['👍', '🎉', '❤️'];

const EmojiBar = memo(function EmojiBar({ onPick }) {
  trackRender('emoji-bar');
  return (
    <div>
      {EMOJIS.map((emoji) => (
        <button key={emoji} aria-label={`Insert ${emoji}`} onClick={() => onPick(emoji)}>
          {emoji}
        </button>
      ))}
    </div>
  );
});

export default function ChatComposer() {
  const [text, setText] = useState('');
  // Stable, and the updater always appends to the latest text.
  const insert = useCallback((emoji) => setText((t) => t + emoji), []);

  return (
    <div>
      <label htmlFor="message">Message</label>
      <textarea id="message" value={text} onChange={(e) => setText(e.target.value)} />
      <EmojiBar onPick={insert} />
    </div>
  );
}
