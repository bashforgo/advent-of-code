import { point } from "@utilities/grid/Point.ts";
import { getAnswersFor, getInputFor } from "@utilities/solution.ts";
import { describe, expect, test } from "bun:test";
import { buildGrid, parseInput, part1, part2 } from "./main.ts";

const { part1Answer, part2Answer } = await getAnswersFor<
  typeof import("./main.ts")
>(import.meta);

const example = `\
7-8
6-9,8
1-4,6
5-7,6,2
9-2,4
3-1
8-3
`;

test("buildGrid", () => {
  expect(buildGrid(parseInput(example).connections)).toEqual([
    [7, 8, 3],
    [5, 6, 1],
    [2, 9, 4],
  ]);
});

describe("part1", () => {
  test("example", () => {
    expect(part1(example)).toBe(6);
  });
  test("input", async () => {
    expect(part1(await getInputFor(import.meta))).toBe(part1Answer);
  });
});

describe("part2", () => {
  test("example", () => {
    expect(
      part2(example, {
        constraints: [point(11, 20), point(10, 22), point(12, 20)],
        targetId: 7,
      }),
    ).toBe("12,22");
  });
  test("input", async () => {
    expect(part2(await getInputFor(import.meta))).toBe(part2Answer);
  });
});
