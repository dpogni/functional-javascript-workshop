# 19 · N-Queens: backtracking with pruning

**Stage:** 4 · Branching recursion · **Level:** Advanced · **Topic:** Place, recurse, undo; pruning the search tree · **File:** `queens.js`

**Builds on:** generating with constraints (16), visited marking (18).  
**New here:** **full backtracking**: make a choice, recurse, then **undo**
the choice and try the next one, while checking constraints early so whole
branches are skipped. N-Queens is the textbook case, and the same skeleton
solves Sudoku, crosswords and scheduling problems.

Place `n` chess queens on an `n × n` board so that no two attack each other:
no two in the same **row**, **column** or **diagonal**.

```
. Q . .      . . Q .
. . . Q      Q . . .
Q . . .      . . . Q
. . Q .      . Q . .      ← the two solutions for n = 4
```

## Your task

In `queens.js`, write `solveNQueens(n)`: every solution, each as an array of
`n` strings (one per row, `'Q'` for a queen and `'.'` for an empty square),
in any order.

- `n = 1` → `[['Q']]`; `n = 2` and `n = 3` have no solutions (`[]`)
- `n = 8` has 92 solutions, and `n = 10` has 724: it must solve `n = 10` in
  well under a second, so prune: never place a queen where it's already
  attacked.

## Check it

Press **▶ Run tests**, or `npm run check rec-19`.

<details><summary>Hint</summary>

Place one queen **per row**, so rows never clash. Recurse row by row, trying
each column, and keep three sets of what's taken:

```js
const cols = new Set(), diag = new Set(), anti = new Set();
// a queen at (row, col) takes column col, diagonal row - col, anti-diagonal row + col

function place(row) {
  if (row === n) { /* record a solution */ return; }
  for (let col = 0; col < n; col++) {
    if (cols.has(col) || diag.has(row - col) || anti.has(row + col)) continue;   // prune
    // take col / diagonals, remember queens[row] = col
    place(row + 1);
    // give them back (undo)
  }
}
```
</details>

<details><summary>Topics to read</summary>

- [Eight queens puzzle](https://en.wikipedia.org/wiki/Eight_queens_puzzle)
- [Backtracking](https://en.wikipedia.org/wiki/Backtracking)
- [`String.prototype.repeat`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/repeat) for drawing a row
</details>

<details><summary>Full explainer (spoilers)</summary>

```js
export function solveNQueens(n) {
  const solutions = [];
  const queens = []; // queens[row] = column
  const cols = new Set(), diag = new Set(), anti = new Set();

  function place(row) {
    if (row === n) {
      solutions.push(queens.map((col) => '.'.repeat(col) + 'Q' + '.'.repeat(n - col - 1)));
      return;
    }
    for (let col = 0; col < n; col++) {
      if (cols.has(col) || diag.has(row - col) || anti.has(row + col)) continue;
      queens.push(col);
      cols.add(col); diag.add(row - col); anti.add(row + col);
      place(row + 1);
      queens.pop();
      cols.delete(col); diag.delete(row - col); anti.delete(row + col);
    }
  }

  place(0);
  return solutions;
}
```

**Choose, explore, un-choose.** The shared state (`queens` and the three
sets) describes the board *right now*. Each loop iteration changes it,
recurses, and restores it exactly, so when `place(row + 1)` returns, the
board is as it was and the next column can be tried. Forgetting the undo is
the classic backtracking bug: later branches see queens that aren't there.

**Diagonals as numbers.** On a "\" diagonal, `row - col` is constant; on a
"/" diagonal, `row + col` is constant. That turns "is this square attacked?"
into three `O(1)` set lookups instead of scanning the board.

**Pruning is everything.** Choosing a column for each row without checks
means `nⁿ` boards (10 billion for `n = 10`); one queen per row and column
gives `n!` (3.6 million). Checking attacks *as you place* cuts the n = 10
search to about 35,000 placements, because a bad early queen eliminates its
whole subtree immediately.

**One row per level** is also a choice of **state ordering**: it removes an
entire class of conflicts (rows) by construction. Good backtracking design is
mostly picking the order of decisions so constraints fail early.

**Talking points:** count-only versions (no strings) are faster; bitmasks
replace the sets in competitive code; symmetry halves the work (mirror the
first queen's column); and Sudoku is the same skeleton with "try each digit
in the next empty cell".
</details>
