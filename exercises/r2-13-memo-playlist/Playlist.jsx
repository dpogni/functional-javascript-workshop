import { useState } from 'react';
import { trackRender } from './renderTracker.js';

// This works, but every row re-renders on every change.
// Make it fast (see README.md). Keep the trackRender call!
function SongRow({ song, onLike, onRemove }) {
  trackRender(song.id);
  return (
    <li>
      {song.title}{' '}
      <button aria-label={`${song.liked ? 'Unlike' : 'Like'} ${song.title}`} aria-pressed={song.liked} onClick={onLike}>
        {song.liked ? '♥' : '♡'}
      </button>{' '}
      <button aria-label={`Remove ${song.title}`} onClick={onRemove}>
        ×
      </button>
    </li>
  );
}

export default function Playlist({ initialSongs }) {
  const [songs, setSongs] = useState(initialSongs);
  const [shuffle, setShuffle] = useState(false);

  const like = (id) => setSongs(songs.map((s) => (s.id === id ? { ...s, liked: !s.liked } : s)));
  const remove = (id) => setSongs(songs.filter((s) => s.id !== id));

  return (
    <div>
      <button onClick={() => setShuffle(!shuffle)}>Shuffle: {shuffle ? 'on' : 'off'}</button>
      <p data-testid="liked-count">{songs.filter((s) => s.liked).length} liked</p>
      <ul>
        {songs.map((song) => (
          <SongRow key={song.id} song={song} onLike={() => like(song.id)} onRemove={() => remove(song.id)} />
        ))}
      </ul>
    </div>
  );
}
