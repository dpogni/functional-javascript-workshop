// Pretend storage: reading and parsing saved settings is slow.
// The grader counts the calls. You don't need to change this file.
const DEFAULTS = { theme: 'light', fontSize: 16, notifications: true };
let stored = null;
let loads = 0;
let saves = 0;

export function loadSettings() {
  loads += 1;
  // Frozen, like any value you get from outside: treat it as read-only.
  return Object.freeze(stored ? JSON.parse(stored) : { ...DEFAULTS });
}

export function saveSettings(settings) {
  saves += 1;
  stored = JSON.stringify(settings);
}

export function getStoreStats() {
  return { loads, saves };
}

export function lastSaved() {
  return stored ? JSON.parse(stored) : null;
}

export function resetStore(initial = null) {
  loads = 0;
  saves = 0;
  stored = initial ? JSON.stringify(initial) : null;
}
