# 18 · Grids: flood fill and counting islands

**Stage:** 4 · Branching recursion · **Level:** Intermediate · **Topic:** Recursing in four directions, marking visited cells · **File:** `grid.js` · ★ Interview problem

**Builds on:** branching recursion (14–16).  
**New here:** recursion on a **grid**. From a cell you can step up, down,
left or right, so each call branches four ways. Unlike a tree, a grid has
**cycles** (right, down, left, up brings you back), so you must mark cells as
**visited**, or the recursion never ends.

This is the paint-bucket tool, and the famous **number of islands**
question.

```js
countIslands([
  [1, 1, 0, 0],
  [1, 0, 0, 1],
  [0, 0, 1, 1],
  [1, 0, 0, 0],
]) // 3 (cells touching up/down/left/right belong together; diagonals don't)
```

## Your task

In `grid.js` (grids are arrays of rows; never change the input):

- `floodFill(image, row, col, color)`: a **new** image where the cell at
  `(row, col)` and every cell connected to it with the **same original
  color** (up / down / left / right) is changed to `color`.
- `countIslands(grid)`: how many separate groups of `1`s there are.
- `largestIsland(grid)`: how many cells the biggest group of `1`s has
  (`0` if there's no land).

## Check it

Press **▶ Run tests**, or `npm run check rec-18`.

<details><summary>Hint</summary>

One recursive helper does the work for all three: "visit this cell and
everything connected to it".

```js
function fill(r, c) {
  if (r < 0 || r >= rows || c < 0 || c >= cols) return;   // off the grid
  if (out[r][c] !== original) return;                      // wrong color, or already filled
  out[r][c] = color;
  fill(r + 1, c); fill(r - 1, c); fill(r, c + 1); fill(r, c - 1);
}
```

For islands, work on a copy (`grid.map((row) => [...row])`) and "sink" each
cell you visit (set it to `0`). Every time the outer loop finds a `1`, that's
a new island: sink it all. Make the helper return how many cells it sank.

`floodFill` with `color` equal to the original color: return a copy right
away, or `fill` will loop forever.
</details>

<details><summary>Topics to read</summary>

- [Flood fill](https://en.wikipedia.org/wiki/Flood_fill)
- [Connected component (graph theory)](https://en.wikipedia.org/wiki/Component_(graph_theory))
</details>

<details><summary>Full explainer (spoilers)</summary>

```js
const copy = (grid) => grid.map((row) => [...row]);

// Replaces the region of `from` cells connected to (r, c) with `to`; returns its size.
function fill(grid, r, c, from, to) {
  if (r < 0 || r >= grid.length || c < 0 || c >= grid[r].length || grid[r][c] !== from) return 0;
  grid[r][c] = to;
  return 1 + fill(grid, r + 1, c, from, to) + fill(grid, r - 1, c, from, to)
           + fill(grid, r, c + 1, from, to) + fill(grid, r, c - 1, from, to);
}

export function floodFill(image, row, col, color) {
  const out = copy(image);
  const original = out[row][col];
  if (original !== color) fill(out, row, col, original, color);
  return out;
}

function islandSizes(grid) {
  const g = copy(grid);
  const sizes = [];
  for (let r = 0; r < g.length; r++) {
    for (let c = 0; c < g[r].length; c++) if (g[r][c] === 1) sizes.push(fill(g, r, c, 1, 0));
  }
  return sizes;
}

export const countIslands = (grid) => islandSizes(grid).length;
export const largestIsland = (grid) => Math.max(0, ...islandSizes(grid));
```

**Visited marking is the base case.** Changing a cell *before* recursing
means any path that comes back to it stops at `grid[r][c] !== from`. That's
also why `floodFill` must skip the case `color === original`: the "visited"
cells would still look unvisited. (A separate `visited` set works too, and
keeps the input untouched without copying.)

**Loop outside, recurse inside.** The nested loop finds a *starting* cell for
each island; the recursion explores that island completely. Each cell is
visited a constant number of times: `O(rows × cols)` overall.

**Bounds first.** Checking `r` and `c` before reading `grid[r][c]` avoids
reading `grid[-1]` (undefined → crash). Doing all the checks at the top of
the call, rather than before each of the four calls, keeps the code short.

**Stack depth** can be as large as the region: a 1000 × 1000 all-land grid
means a million nested calls and a stack overflow. Production code (and a
good follow-up answer) uses an explicit stack or queue: push the start, then
pop a cell, fill it, push its neighbours. Same algorithm, no recursion
limit. Breadth-first with a queue also gives you shortest distances (the
"rotting oranges" / maze family).
</details>
