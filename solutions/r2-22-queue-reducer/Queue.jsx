import { useReducer } from 'react';

export const initialQueue = { songs: [], added: 0 };

function move(state, key, delta) {
  const i = state.songs.findIndex((s) => s.key === key);
  const j = i + delta;
  if (i === -1 || j < 0 || j >= state.songs.length) return state; // nothing to do
  const songs = [...state.songs];
  [songs[i], songs[j]] = [songs[j], songs[i]];
  return { ...state, songs };
}

export function queueReducer(state, action) {
  switch (action.type) {
    case 'ADD':
      return {
        added: (state.added ?? 0) + 1,
        songs: [...state.songs, { ...action.song, key: `${action.song.id}-${state.added ?? 0}` }],
      };
    case 'REMOVE':
      return { ...state, songs: state.songs.filter((s) => s.key !== action.key) };
    case 'MOVE_UP':
      return move(state, action.key, -1);
    case 'MOVE_DOWN':
      return move(state, action.key, 1);
    case 'CLEAR':
      return { ...state, songs: [] };
    default:
      return state;
  }
}

export function formatDuration(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = String(totalSeconds % 60).padStart(2, '0');
  return `${minutes}:${seconds}`;
}

export default function Queue({ library }) {
  const [state, dispatch] = useReducer(queueReducer, initialQueue);
  const total = state.songs.reduce((sum, s) => sum + s.seconds, 0);

  return (
    <div>
      <div>
        {library.map((song) => (
          <button key={song.id} onClick={() => dispatch({ type: 'ADD', song })}>
            Add {song.title}
          </button>
        ))}
      </div>
      {state.songs.length === 0 ? (
        <p>Queue is empty</p>
      ) : (
        <ol>
          {state.songs.map((song) => (
            <li key={song.key}>
              {song.title}{' '}
              <button aria-label={`Move ${song.title} up`} onClick={() => dispatch({ type: 'MOVE_UP', key: song.key })}>
                ↑
              </button>
              <button aria-label={`Move ${song.title} down`} onClick={() => dispatch({ type: 'MOVE_DOWN', key: song.key })}>
                ↓
              </button>
              <button aria-label={`Remove ${song.title}`} onClick={() => dispatch({ type: 'REMOVE', key: song.key })}>
                ×
              </button>
            </li>
          ))}
        </ol>
      )}
      <p data-testid="total">Total {formatDuration(total)}</p>
      <button onClick={() => dispatch({ type: 'CLEAR' })}>Clear queue</button>
    </div>
  );
}
