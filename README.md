# Advent of Code 2026

My solutions for [Advent of Code 2026][aoc-2026], written in JavaScript.

## Layout

Each day lives in its own folder:

```
day##/
  README.md      # link to the puzzle, a short summary and notes on my approach
  solution.js    # both parts; reads the input file from the first argument
  sample.txt     # example input
  input.txt      # actual puzzle input (gitignored)
```

Puzzle text and personal inputs are not included, as requested by the [Advent of
Code FAQ][aoc-faq]. Each day's README links to the puzzle instead.

## Setup

Requires Node 26 (pinned in `.node-version`) and [pnpm].

```bash
fnm install   # installs the Node version from .node-version
pnpm install
```

## Running a day

```bash
pnpm day 1              # run day01 against input.txt
pnpm day 1 --sample     # run against sample.txt (short form: -s)
pnpm day 1 --watch      # rerun on every save (short form: -w)
```

Add your puzzle input as `input.txt` in the day's folder first. You can also run
a solution directly:

```bash
node day01/solution.js day01/sample.txt
```

## Tooling

| Command       | What it does                        |
| ------------- | ----------------------------------- |
| `pnpm lint`   | Lint with ESLint (flat config)      |
| `pnpm format` | Format with Prettier                |
| `pnpm test`   | Run tests with the Node test runner |

Recommended editor extensions are listed in `.vscode/extensions.json`.

[aoc-2026]: https://adventofcode.com/2026
[aoc-faq]: https://adventofcode.com/2026/about
[pnpm]: https://pnpm.io
