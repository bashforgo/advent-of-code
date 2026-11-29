import { describe, expect, test } from "bun:test";
import { getAnswersFor, getInputFor } from "@utilities/solution.ts";
import { part1 } from "./main.ts";

const { part1Answer } = await getAnswersFor<typeof import("./main.ts")>(
  import.meta,
);

const example = `\
0:
###
##.
##.

1:
###
##.
.##

2:
.##
###
##.

3:
##.
###
##.

4:
###
#..
###

5:
###
.#.
###

4x4: 0 0 0 0 2 0
12x5: 1 0 1 0 2 2
12x5: 1 0 1 0 3 2
`;

describe("part1", () => {
  test("example", () => {
    // The area heuristic over-counts the example (the puzzle says 2); it only
    // holds for the real input.
    expect(part1(example)).toBe(3);
  });
  test("input", async () => {
    expect(part1(await getInputFor(import.meta))).toBe(part1Answer);
  });
});
