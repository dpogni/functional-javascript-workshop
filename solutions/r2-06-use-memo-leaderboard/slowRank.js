// Pretend this is expensive. The grader counts how often it runs.
// You don't need to change this file.
let calls = 0;

export function slowRank(players, minScore) {
  calls += 1;
  return players.filter((p) => p.score >= minScore).sort((a, b) => b.score - a.score);
}

export function getRankCalls() {
  return calls;
}

export function resetRankCalls() {
  calls = 0;
}
