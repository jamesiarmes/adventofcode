// Advent of Code 2026 Day 1
import fs from 'node:fs';

function topIds(ids, sliceStart = 0, sliceEnd = ids.length) {
  const occurrences = new Map();
  for (const id of ids) {
    occurrences.set(id, (occurrences.get(id) ?? 0) + 1);
  }

  return [...occurrences]
    .sort((a, b) => b[1] - a[1])
    .slice(sliceStart, sliceEnd)
    .map(([id]) => parseInt(id));
}

function product(arr) {
  return arr.reduce((product, n) => product * n, 1);
}

function part1(data) {
  return product(topIds(data.trim().split('\n'), 0, 3));
}

function part2(data) {
  return product(topIds(data.trim().split('\n'), -3));
}

const data = fs.readFileSync(process.argv[2] ?? 0, 'utf8');
console.log(`Part 1: ${part1(data)}`);
console.log(`Part 2: ${part2(data)}`);
