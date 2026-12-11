// The workshop's areas ("tracks"), shared by the browser UI and the terminal CLI.
// Folder names never change (saved code and progress are keyed by them):
//   01-…36-…      React, set A
//   r2-01-…       React, set B (fresh versions of set A, same progression)
//   37-tw-…43-tw- Tailwind
//   ts-01-…       TypeScript
//   rec-01-…      Recursion

export const TRACKS = [
  {
    id: 'react',
    label: 'React',
    sets: [
      { id: 'a', label: 'Set A' },
      { id: 'b', label: 'Set B' },
    ],
  },
  { id: 'tailwind', label: 'Tailwind', sets: null },
  { id: 'typescript', label: 'TypeScript', sets: null },
  { id: 'recursion', label: 'Recursion', sets: null },
];

const TAILWIND_OFFSET = 36; // 37-tw-… is Tailwind #1

/**
 * Where an exercise belongs, and how to refer to it.
 * `short` is what you type after `npm run check` (e.g. 3, r2-3, tw-1, ts-5, rec-2).
 */
export function classify(id) {
  let m;
  if ((m = /^rec-(\d\d)-/.exec(id))) return { track: 'recursion', set: null, n: Number(m[1]), short: `rec-${Number(m[1])}` };
  if ((m = /^ts-(\d\d)-/.exec(id))) return { track: 'typescript', set: null, n: Number(m[1]), short: `ts-${Number(m[1])}` };
  if ((m = /^r2-(\d\d)-/.exec(id))) return { track: 'react', set: 'b', n: Number(m[1]), short: `r2-${Number(m[1])}` };
  if ((m = /^(\d\d)-tw-/.exec(id))) {
    const n = Number(m[1]) - TAILWIND_OFFSET;
    return { track: 'tailwind', set: null, n, short: `tw-${n}` };
  }
  if ((m = /^(\d\d)-/.exec(id))) return { track: 'react', set: 'a', n: Number(m[1]), short: String(Number(m[1])) };
  return null;
}

export const isTailwind = (id) => classify(id)?.track === 'tailwind';
export const isTypeScript = (id) => classify(id)?.track === 'typescript';

/** Sort order: track, then set, then number. */
export function compareIds(a, b) {
  const order = (id) => {
    const c = classify(id);
    const t = TRACKS.findIndex((x) => x.id === c.track);
    return [t, c.set === 'b' ? 1 : 0, c.n];
  };
  const [x, y] = [order(a), order(b)];
  for (let i = 0; i < x.length; i++) if (x[i] !== y[i]) return x[i] - y[i];
  return 0;
}
