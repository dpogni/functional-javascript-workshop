import { useState } from 'react';

export default function Composer({ limit = 280, onPost }) {
  const [text, setText] = useState('');

  // All derived from `text` and `limit`.
  const remaining = limit - text.length;
  const over = remaining < 0;
  const canPost = text.trim() !== '' && !over;

  return (
    <div>
      <label htmlFor="message">Message</label>
      <textarea id="message" value={text} onChange={(e) => setText(e.target.value)} />
      <p data-testid="remaining" data-over={String(over)}>
        {remaining} characters left
      </p>
      <button
        disabled={!canPost}
        onClick={() => {
          onPost?.(text.trim());
          setText('');
        }}
      >
        Post
      </button>
    </div>
  );
}
