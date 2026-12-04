// Advent of Code 2026 Day 2
import fs from 'node:fs';

const COLORS = 'roygbv';
const SIZE = COLORS.length;

function walk(instructions) {
  let distance = 0;
  let current = 0;

  for (const color of instructions) {
    const next = COLORS.indexOf(color);
    distance += ((next - current + SIZE - 1) % SIZE) + 1;
    current = next;
  };

  return distance;
}

function part1(data) {
  return walk(data);
}

function part2(data) {
  const rank = color => (SIZE - COLORS.indexOf(color)) % SIZE;
  const optimized = [...data].toSorted((a, b) => rank(a) - rank(b));

  return walk(optimized);
}

const data = fs.readFileSync(process.argv[2] ?? 0, 'utf8').trim();
console.log(data);
console.log(`Part 1: ${part1(data)}`);
console.log(`Part 2: ${part2(data)}`);
