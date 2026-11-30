import { useReducer } from 'react';

// TODO: implement the queue described in README.md

export const initialQueue = { songs: [] };

export function queueReducer(state, action) {
  return state;
}

export function formatDuration(totalSeconds) {
  return '0:00';
}

export default function Queue({ library }) {
  const [state, dispatch] = useReducer(queueReducer, initialQueue);
  return (
    <section>
      <h1>Up next</h1>
    </section>
  );
}
