// Builds the list of exercises from the files in /exercises and /solutions.
import { marked } from 'marked';
import { classify, compareIds } from './tracks.js';

const readmes = import.meta.glob('../exercises/*/README.md', { query: '?raw', import: 'default', eager: true });
const starterFiles = import.meta.glob('../exercises/*/*.{js,jsx,ts,tsx,css}', { query: '?raw', import: 'default', eager: true });
const solutionFiles = import.meta.glob('../solutions/*/*.{js,jsx,ts,tsx}', { query: '?raw', import: 'default', eager: true });

function parse(path, readme) {
  const id = path.split('/').at(-2);
  const lines = readme.split('\n');
  const title = lines[0].replace(/^#\s*\d+\s*·\s*/, '');
  const meta = lines[2];
  const field = (name) => meta.match(new RegExp(`\\*\\*${name}:\\*\\*\\s*(.+?)\\s*(?:·\\s*\\*\\*|·\\s*★|$)`))?.[1] ?? '';
  const file = field('File').replace(/`/g, '');

  // The brief, minus the title/metadata (shown in the UI) and the terminal
  // instructions (not relevant in the browser).
  const body = lines
    .slice(3)
    .join('\n')
    .replace(/## Check it[\s\S]*?(?=<details>|$)/, '');

  const helpers = Object.keys(starterFiles)
    .filter((p) => p.includes(`/${id}/`) && !p.endsWith(`/${file}`))
    .map((p) => ({ name: p.split('/').at(-1), code: starterFiles[p] }));

  const place = classify(id);
  return {
    id,
    track: place.track,
    set: place.set,
    short: place.short,
    number: String(place.n).padStart(2, '0'),
    title,
    stage: field('Stage'),
    level: field('Level'),
    topic: field('Topic'),
    interview: meta.includes('★'),
    tailwind: place.track === 'tailwind',
    typescript: place.track === 'typescript',
    file,
    starter: starterFiles[`../exercises/${id}/${file}`],
    solution: solutionFiles[`../solutions/${id}/${file}`],
    helpers,
    // Links in a brief point at the React docs: open them in a new tab so the
    // editor (and the code in it) stays put.
    html: marked.parse(body).replaceAll('<a href="http', '<a target="_blank" rel="noreferrer" href="http'),
  };
}

export const exercises = Object.entries(readmes)
  .map(([path, readme]) => parse(path, readme))
  .sort((a, b) => compareIds(a.id, b.id));

/** The exercises in one area (and, for React, one set), in order. */
export function listFor(track, set) {
  return exercises.filter((e) => e.track === track && (set == null || e.set === set));
}

export function stagesOf(list) {
  return [...new Set(list.map((e) => e.stage))].map((stage) => ({
    stage,
    exercises: list.filter((e) => e.stage === stage),
  }));
}

export const byId = Object.fromEntries(exercises.map((e) => [e.id, e]));
