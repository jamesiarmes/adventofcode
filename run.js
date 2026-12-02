#!/usr/bin/env node
// Run a day's solution: `pnpm day <day> [--sample] [--watch]`
import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { parseArgs } from 'node:util';

const usage = 'Usage: pnpm day <day 1-25> [--sample | -s] [--watch | -w]';

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    sample: { type: 'boolean', short: 's', default: false },
    watch: { type: 'boolean', short: 'w', default: false },
  },
});

function fail(message) {
  console.error(`${message}\n${usage}`);
  process.exit(1);
}

const day = Number(positionals[0]);
if (positionals.length !== 1 || !Number.isInteger(day) || day < 1 || day > 25) {
  fail('Expected a single day number between 1 and 25.');
}

const dir = join(import.meta.dirname, `day${String(day).padStart(2, '0')}`);
const solution = join(dir, 'solution.js');
const input = join(dir, values.sample ? 'sample.txt' : 'input.txt');

for (const file of [solution, input]) {
  if (!existsSync(file)) fail(`Missing file: ${file}`);
}

const nodeArgs = [...(values.watch ? ['--watch'] : []), solution, input];
const { status } = spawnSync(process.execPath, nodeArgs, { stdio: 'inherit' });
process.exitCode = status ?? 1;
