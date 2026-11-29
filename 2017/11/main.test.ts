import { describe, expect, test } from "bun:test";
import { getAnswersFor, getInputFor } from "@utilities/solution.ts";
import { computeDistance, Direction, part1, part2 } from "./main.ts";

const { part1Answer, part2Answer } = await getAnswersFor<
  typeof import("./main.ts")
>(import.meta);

describe("computeDistance", () => {
  test('computeDistance("ne,ne,ne") === 3', () => {
    expect(
      computeDistance([
        Direction.NorthEast,
        Direction.NorthEast,
        Direction.NorthEast,
      ]),
    ).toBe(3);
  });

  test('computeDistance("ne,ne,sw,sw") === 0', () => {
    expect(
      computeDistance([
        Direction.NorthEast,
        Direction.NorthEast,
        Direction.SouthWest,
        Direction.SouthWest,
      ]),
    ).toBe(0);
  });

  test('computeDistance("ne,ne,s,s") === 2', () => {
    expect(
      computeDistance([
        Direction.NorthEast,
        Direction.NorthEast,
        Direction.South,
        Direction.South,
      ]),
    ).toBe(2);
  });

  test('computeDistance("se,sw,se,sw,sw") === 3', () => {
    expect(
      computeDistance([
        Direction.SouthEast,
        Direction.SouthWest,
        Direction.SouthEast,
        Direction.SouthWest,
        Direction.SouthWest,
      ]),
    ).toBe(3);
  });
});

describe("part1", () => {
  test("input", async () => {
    expect(part1(await getInputFor(import.meta))).toBe(part1Answer);
  });
});

describe("part2", () => {
  test("input", async () => {
    expect(part2(await getInputFor(import.meta))).toBe(part2Answer);
  });
});
