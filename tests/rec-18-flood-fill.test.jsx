import { floodFill, countIslands, largestIsland } from '@ex/rec-18-flood-fill/grid.js';

const map = () => [
  [1, 1, 0, 0, 0],
  [1, 0, 0, 1, 1],
  [0, 0, 1, 1, 0],
  [1, 0, 0, 0, 0],
  [1, 1, 0, 1, 0],
];

describe('18 · Flood fill and islands', () => {
  test('floodFill recolors the connected region only', () => {
    const image = [
      [1, 1, 1],
      [1, 1, 0],
      [1, 0, 1],
    ];
    expect(floodFill(image, 1, 1, 2)).toEqual([
      [2, 2, 2],
      [2, 2, 0],
      [2, 0, 1],
    ]);
  });

  test('floodFill does not cross diagonals', () => {
    expect(
      floodFill(
        [
          [0, 1],
          [1, 0],
        ],
        0,
        0,
        5
      )
    ).toEqual([
      [5, 1],
      [1, 0],
    ]);
  });

  test('floodFill with the same color returns an equal copy (and terminates)', () => {
    const image = [
      [3, 3],
      [3, 3],
    ];
    const out = floodFill(image, 0, 0, 3);
    expect(out).toEqual(image);
    expect(out).not.toBe(image);
  });

  test('floodFill never changes the input', () => {
    const image = [
      [1, 1],
      [0, 1],
    ];
    floodFill(image, 0, 0, 9);
    expect(image).toEqual([
      [1, 1],
      [0, 1],
    ]);
  });

  test('countIslands', () => {
    expect(countIslands([])).toBe(0);
    expect(countIslands([[0, 0]])).toBe(0);
    expect(countIslands([[1]])).toBe(1);
    expect(countIslands(map())).toBe(4);
    expect(
      countIslands([
        [1, 0, 1],
        [0, 1, 0],
        [1, 0, 1],
      ])
    ).toBe(5);
  });

  test('largestIsland', () => {
    expect(largestIsland([[0]])).toBe(0);
    expect(largestIsland(map())).toBe(4);
    const ring = [
      [1, 1, 1, 1],
      [1, 0, 0, 1],
      [1, 1, 1, 1],
    ];
    expect(largestIsland(ring)).toBe(10);
    expect(countIslands(ring)).toBe(1);
  });

  test('works on a 50 × 50 grid, and never changes the input', () => {
    const big = Array.from({ length: 50 }, (_, r) => Array.from({ length: 50 }, (_, c) => (r % 4 === 3 && c !== 0 ? 0 : 1)));
    const before = JSON.stringify(big);
    expect(countIslands(big)).toBe(1);
    expect(largestIsland(big)).toBe(2500 - 12 * 49);
    expect(JSON.stringify(big)).toBe(before);
    const checker = Array.from({ length: 50 }, (_, r) => Array.from({ length: 50 }, (_, c) => (r + c) % 2));
    expect(countIslands(checker)).toBe(1250);
  });
});
