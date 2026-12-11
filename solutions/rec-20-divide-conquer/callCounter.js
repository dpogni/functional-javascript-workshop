// Used by the grader to count calls. You don't need to change this file.
// Keep the `countCall(...)` line at the top of each function that has one.
const counts = new Map();
let budget = Infinity;

export function countCall(name) {
  const n = (counts.get(name) ?? 0) + 1;
  counts.set(name, n);
  if (n > budget) {
    throw new Error(
      `${name}() was called more than ${budget.toLocaleString('en-US')} times for one answer. ` +
        'Your solution is doing far more work than it needs to.'
    );
  }
}

export function getCallCount(name) {
  return counts.get(name) ?? 0;
}

/** Clears the counts. With a budget, a call over it throws instead of running on (and on). */
export function resetCalls(maxCalls = Infinity) {
  counts.clear();
  budget = maxCalls;
}
