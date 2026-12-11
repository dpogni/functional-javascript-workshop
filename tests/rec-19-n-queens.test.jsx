import { solveNQueens } from '@ex/rec-19-n-queens/queens.js';

function isValid(board, n) {
  if (board.length !== n || board.some((row) => row.length !== n || !/^\.*Q\.*$/.test(row))) return false;
  const cols = board.map((row) => row.indexOf('Q'));
  for (let a = 0; a < n; a++) {
    for (let b = a + 1; b < n; b++) {
      if (cols[a] === cols[b] || Math.abs(cols[a] - cols[b]) === b - a) return false;
    }
  }
  return true;
}

const key = (board) => board.join('/');

describe('19 · N-Queens', () => {
  test('n = 1, 2, 3', () => {
    expect(solveNQueens(1)).toEqual([['Q']]);
    expect(solveNQueens(2)).toEqual([]);
    expect(solveNQueens(3)).toEqual([]);
  });

  test('n = 4: exactly the two solutions', () => {
    expect(solveNQueens(4).map(key).sort()).toEqual(['..Q./Q.../...Q/.Q..', '.Q../...Q/Q.../..Q.']);
  });

  test('n = 6 and n = 8: the right number of valid, distinct boards', () => {
    const six = solveNQueens(6);
    expect(six).toHaveLength(4);
    expect(six.every((b) => isValid(b, 6))).toBe(true);
    const eight = solveNQueens(8);
    expect(eight).toHaveLength(92);
    expect(new Set(eight.map(key)).size).toBe(92);
    expect(eight.every((b) => isValid(b, 8))).toBe(true);
  });

  test('n = 10 in well under a second (prune as you place)', () => {
    const start = performance.now();
    const ten = solveNQueens(10);
    expect(performance.now() - start).toBeLessThan(1000);
    expect(ten).toHaveLength(724);
    expect(ten.every((b) => isValid(b, 10))).toBe(true);
  });
});
