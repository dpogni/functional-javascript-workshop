// Pretend storage and analytics. The grader counts the calls.
// You don't need to change this file.
let stored = [];
const stats = { reads: 0, writes: 0, views: [] };

export function readRecent() {
  stats.reads += 1;
  return Object.freeze([...stored]);
}

export function writeRecent(ids) {
  stats.writes += 1;
  stored = [...ids];
}

// Returns a new, frozen list with `id` at the front (no duplicates, max 5).
export function withCurrent(list, id) {
  return Object.freeze([id, ...list.filter((x) => x !== id)].slice(0, 5));
}

export function trackView(productId) {
  stats.views.push(productId);
}

export function getStats() {
  return { reads: stats.reads, writes: stats.writes, views: [...stats.views], stored: [...stored] };
}

export function resetStore(initial = []) {
  stored = [...initial];
  stats.reads = 0;
  stats.writes = 0;
  stats.views = [];
}
