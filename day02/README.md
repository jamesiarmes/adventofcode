# Day 2: Fulminating Farmland

Puzzle: <https://adventofcode.com/2026/day/2>

## Summary

A robot starts on red and travels along a repeating cycle of six colored
waypoints. The input is a single line of color letters, each telling the robot
to move forward to the next waypoint of that color.

- Asking for the color it's already on means a full loop
- **Part 1** asks for the total distance traveled
- **Part 2** asks for the total after rearranging the instructions so that each
  move is as long as possible

## Approach

1. Store the cycle as a string, so a color's index is its position

   | r   | o   | y   | g   | b   | v   |
   | --- | --- | --- | --- | --- | --- |
   | 0   | 1   | 2   | 3   | 4   | 5   |

1. Walk the instructions, add the distance between the current color position
   and the next one
1. Sort the instructions counter-clockwise starting from red to optimize them,
   then walk the result

Both parts share `walk`; they only differ in the order of the instructions.

### Breaking down the math

We determine the distance between two colors using `((next - current + SIZE - 1)
% SIZE) + 1`. This breaks down as:

- `next - current`: The base distance, resulting in a negative when we need to
  wrap around
- `+ SIZE`: We add the total size so that modulus (`%`) gives us a positive
  number; in JavaScript `-3 % 6` results in `-3` rather than `3`
- `% SIZE`: Ensures the distance wraps around correctly within the cycle
- `-1` and `+1`: Shifts the range from **0–5** to **1–6**, so moving to the
  current color counts as a full loop (**6**) instead of **0**

So if we have the instructions `robbb`, we get the following:

| Move   | Equation                    | Reduced       | Result |
| ------ | --------------------------- | ------------- | ------ |
| r → r  | `((0 - 0 + 6 - 1) % 6) + 1` | `(5 % 6) + 1` | **6**  |
| r → o  | `((1 - 0 + 6 - 1) % 6) + 1` | `(6 % 6) + 1` | **1**  |
| o → b  | `((4 - 1 + 6 - 1) % 6) + 1` | `(8 % 6) + 1` | **3**  |
| b → b  | `((4 - 4 + 6 - 1) % 6) + 1` | `(5 % 6) + 1` | **6**  |
| b → b  | `((4 - 4 + 6 - 1) % 6) + 1` | `(5 % 6) + 1` | **6**  |

## Notes

- The longest possible move is to the current color, followed by the color just
  behind it
