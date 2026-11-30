import { useState } from 'react';
import { trackRender } from './renderTracker.js';

const EMOJIS = ['👍', '🎉', '❤️'];

// This works, but EmojiBar re-renders on every keystroke.
// Make it skip those renders (see README.md). Keep the trackRender call!
function EmojiBar({ onPick }) {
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
}

export default function ChatComposer() {
  const [text, setText] = useState('');
  const insert = (emoji) => setText(text + emoji);

  return (
    <div>
      <label htmlFor="message">Message</label>
      <textarea id="message" value={text} onChange={(e) => setText(e.target.value)} />
      <EmojiBar onPick={insert} />
    </div>
  );
}
