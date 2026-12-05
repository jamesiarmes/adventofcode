# Day 3: Foggy Forest

Puzzle: <https://adventofcode.com/2026/day/3>

## Summary

The input is a grid map of a forest, where `#` is a tree and `.` is ground. The
goal is to count the squares formed by four trees, one at each corner. Only the
corners matter, and squares can overlap or share trees.

- **Part 1** counts only grid-aligned squares
- **Part 2** counts squares at any rotation

## Approach

1. Parse the map into a list of tree positions
1. Store the positions in a `Set`, so checking for a tree at a given position is
   fast
1. Treat each pair of trees `a` and `b` as one side of a square, and calculate
   where the other two corners would be
1. Count the square if there are trees at both of those corners

Both parts share `parseTrees` and `countSquares`, with a flag to indicate
whether to count only grid-aligned squares or also rotated squares..

### Finding the other corners

The side from `a` to `b` is described by `(deltaRow, deltaColumn)`. Turning that
side by 90 degrees gives `(deltaColumn, -deltaRow)`, which we add to both `a`
and `b`:

- `c = (a.row + deltaColumn, a.column - deltaRow)`
- `d = (b.row + deltaColumn, b.column - deltaRow)`

For example, with positions written as `(row, column)`:

**Grid-aligned:** if `a` is at `(0, 1)` and `b` is at `(0, 4)`, the side is
`(0, 3)`, which puts `c` at `(3, 1)` and `d` at `(3, 4)`.

```text
.a..b
.....
.....
.c..d
```

**Rotated:** if `a` is at `(0, 1)` and `b` is at `(1, 4)`, the side is `(1, 3)`,
which puts `c` at `(3, 0)` and `d` at `(4, 3)`.

```text
.a...
....b
.....
c....
...d.
```

### Counting each square once

We walk the entire set of tree positions, from left to right and top to bottom,
but we only want to count each square once.

- If `deltaColumn < 0`, the side points left, so we skip it
- If `deltaRow < 0`, the side points up, so we skip it
- If `deltaColumn == 0`, the side points straight up or down, meaning we're at
  the top most corner of the square (if it is one), so we skip it

```js
if (deltaRow < 0 || deltaColumn <= 0) continue;
```

## Notes

- `{ row, column }`: Creates an object with properties that match the variable
  names
- I'm learning that I should reach for `for` first, instead of `.forEach()`
