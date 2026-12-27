import { point } from "@utilities/grid/Point.ts";
import { getAnswersFor, getInputFor } from "@utilities/solution.ts";
import { describe, expect, test } from "bun:test";
import {
  computePrintTime,
  parseInput,
  part1,
  part2,
  positionFactorOf,
} from "./main.ts";

const { part1Answer, part2Answer } = await getAnswersFor<
  typeof import("./main.ts")
>(import.meta);

const example6x6 = `\
...#..
......
F...F.
L..7..
......
...#..
`;

const example3x3 = `\
F-7
|#|
L-J
`;

const example10x10 = `\
..........
.|.F..|...
..|....-..
...L.F-..J
L...#...-.
.....-...|
..7#L..|..
|.........
..||..-.-.
..........
`;

describe("positionFactor", () => {
  test("top left", () => {
    expect(positionFactorOf(point(0, 0))).toBe(1);
  });
  test("bottom left of 26 x 3", () => {
    expect(positionFactorOf(point(2, 25))).toBe(2026);
  });
});

describe("computePrintTime", () => {
  test("small", () => {
    const { tiles } = parseInput(example3x3);
    const time = computePrintTime(tiles);
    expect(time).toBe(50_104);
  });
  test("large", () => {
    const { tiles } = parseInput(example10x10);
    const time = computePrintTime(tiles);
    expect(time).toBe(428_507);
  });
});

describe("part1", () => {
  test("example", () => {
    expect(part1(example6x6)).toBe(290_521);
  });
  test("large example", () => {
    expect(part1(example10x10)).toBe(1_853_455);
  });
  test("input", async () => {
    expect(part1(await getInputFor(import.meta))).toBe(part1Answer);
  });
});

describe("part2", () => {
  test("example", () => {
    expect(part2(example6x6)).toBe(662_985);
  });
  test("large example", () => {
    expect(part2(example10x10)).toBe(2_663_193);
  });
  test("input", async () => {
    expect(part2(await getInputFor(import.meta))).toBe(part2Answer);
  });
});
