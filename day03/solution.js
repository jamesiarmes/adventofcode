// Advent of Code 2026 Day 3
import fs from 'node:fs';

function parseTrees(data) {
  const lines = data.split('\n');
  const trees = [];

  for (let row = 0; row < lines.length; row++) {
    for (let column = 0; column < lines[row].length; column++) {
      if (lines[row][column] === '#') {
        trees.push({ row, column });
      }
    }
  }

  return trees;
}

function countSquares(trees, rotated = false) {
  const plots = new Set(trees.map(({ row, column }) => `${row},${column}`));
  const hasTree = (row, column) => plots.has(`${row},${column}`);
  let squares = 0;

  for (const a of trees) {
    for (const b of trees) {
      if (a === b || (!rotated && a.row !== b.row)) continue;

      // Calculate the plots that wold create a perfect square.
      const deltaRow = b.row - a.row;
      const deltaColumn = b.column - a.column;
      const c = { row: a.row + deltaColumn, column: a.column - deltaRow };
      const d = { row: b.row + deltaColumn, column: b.column - deltaRow };

      if (deltaRow < 0 || deltaColumn <= 0) continue;

      if (hasTree(c.row, c.column) && hasTree(d.row, d.column)) {
        squares++;
      }
    }
  }

  return squares;
}

function part1(data) {
  return countSquares(parseTrees(data));
}

function part2(data) {
  return countSquares(parseTrees(data), true);
}

const data = fs.readFileSync(process.argv[2] ?? 0, 'utf8').trim();
console.log(`Part 1: ${part1(data)}`);
console.log(`Part 2: ${part2(data)}`);
