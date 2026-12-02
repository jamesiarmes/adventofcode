# Day 1

Puzzle: <https://adventofcode.com/2026/day/1>

## Summary

The input is a list of IDs, one per line. Part 1 asks for the product of the
three most frequently occurring IDs. Part 2 asks for the product of the three
_least_ frequently occurring IDs.

## Approach

1. Count how many times each ID appears using a `Map`
1. Sort the `[id, count]` entries by count, descending
1. Take a slice of the entries and multiply the IDs together

`topIds` takes a slice range, so both parts can reuse the same logic while
specifying the range for the slice they need.

## Notes

- Sorting costs O(n log n) in the number of distinct IDs. It could be done in a
  single pass with a heap, but the input is small and JS lacks a native heap
  implementation
