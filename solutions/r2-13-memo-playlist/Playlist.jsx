import { memo, useCallback, useState } from 'react';
import { trackRender } from './renderTracker.js';

const SongRow = memo(function SongRow({ song, onLike, onRemove }) {
  trackRender(song.id);
  return (
    <li>
      {song.title}{' '}
      <button
        aria-label={`${song.liked ? 'Unlike' : 'Like'} ${song.title}`}
        aria-pressed={song.liked}
        onClick={() => onLike(song.id)}
      >
        {song.liked ? '♥' : '♡'}
      </button>{' '}
      <button aria-label={`Remove ${song.title}`} onClick={() => onRemove(song.id)}>
        ×
      </button>
    </li>
  );
});

export default function Playlist({ initialSongs }) {
  const [songs, setSongs] = useState(initialSongs);
  const [shuffle, setShuffle] = useState(false);

  // Stable callbacks with updaters: no stale `songs`, and memo keeps working.
  const like = useCallback((id) => setSongs((prev) => prev.map((s) => (s.id === id ? { ...s, liked: !s.liked } : s))), []);
  const remove = useCallback((id) => setSongs((prev) => prev.filter((s) => s.id !== id)), []);

  return (
    <div>
      <button onClick={() => setShuffle((s) => !s)}>Shuffle: {shuffle ? 'on' : 'off'}</button>
      <p data-testid="liked-count">{songs.filter((s) => s.liked).length} liked</p>
      <ul>
        {songs.map((song) => (
          <SongRow key={song.id} song={song} onLike={like} onRemove={remove} />
        ))}
      </ul>
    </div>
  );
}
