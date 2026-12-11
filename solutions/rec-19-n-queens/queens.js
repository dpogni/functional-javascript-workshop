export function solveNQueens(n) {
  const solutions = [];
  const queens = []; // queens[row] = column
  const cols = new Set();
  const diag = new Set(); // row - col is constant on a "\" diagonal
  const anti = new Set(); // row + col is constant on a "/" diagonal

  function place(row) {
    if (row === n) {
      solutions.push(queens.map((col) => '.'.repeat(col) + 'Q' + '.'.repeat(n - col - 1)));
      return;
    }
    for (let col = 0; col < n; col++) {
      if (cols.has(col) || diag.has(row - col) || anti.has(row + col)) continue; // attacked: prune
      queens.push(col);
      cols.add(col);
      diag.add(row - col);
      anti.add(row + col);
      place(row + 1);
      queens.pop(); // undo
      cols.delete(col);
      diag.delete(row - col);
      anti.delete(row + col);
    }
  }

  place(0);
  return solutions;
}
