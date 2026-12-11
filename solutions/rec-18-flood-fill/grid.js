const copy = (grid) => grid.map((row) => [...row]);

// Replaces the region of `from` cells connected to (r, c) with `to`; returns its size.
function fill(grid, r, c, from, to) {
  if (r < 0 || r >= grid.length || c < 0 || c >= grid[r].length || grid[r][c] !== from) return 0;
  grid[r][c] = to; // mark before recursing, so paths that come back stop here
  return (
    1 +
    fill(grid, r + 1, c, from, to) +
    fill(grid, r - 1, c, from, to) +
    fill(grid, r, c + 1, from, to) +
    fill(grid, r, c - 1, from, to)
  );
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
