import { describe, expect, test } from "bun:test";
import { getAnswersFor, getInputFor } from "@utilities/solution.ts";
import {
  findIndexOfPattern,
  part1,
  part2,
  scoresOf10RecipesAfterN,
} from "./main.ts";

const { part1Answer, part2Answer } = await getAnswersFor<
  typeof import("./main.ts")
>(import.meta);

describe("scoresOf10RecipesAfterN", () => {
  test("scoresOf10RecipesAfterN(9)", () => {
    expect(scoresOf10RecipesAfterN(9)).toEqual([5, 1, 5, 8, 9, 1, 6, 7, 7, 9]);
  });

  test("scoresOf10RecipesAfterN(5)", () => {
    expect(scoresOf10RecipesAfterN(5)).toEqual([0, 1, 2, 4, 5, 1, 5, 8, 9, 1]);
  });

  test("scoresOf10RecipesAfterN(18)", () => {
    expect(scoresOf10RecipesAfterN(18)).toEqual([9, 2, 5, 1, 0, 7, 1, 0, 8, 5]);
  });

  test("scoresOf10RecipesAfterN(2018)", () => {
    expect(scoresOf10RecipesAfterN(2018)).toEqual([
      5, 9, 4, 1, 4, 2, 9, 8, 8, 2,
    ]);
  });
});

describe("findIndexOfPattern", () => {
  test('findIndexOfPattern("51589")', () => {
    const result = findIndexOfPattern("51589");
    expect(result.index).toBe(9);
  });

  test('findIndexOfPattern("01245")', () => {
    const result = findIndexOfPattern("01245");
    expect(result.index).toBe(5);
  });

  test('findIndexOfPattern("92510")', () => {
    const result = findIndexOfPattern("92510");
    expect(result.index).toBe(18);
  });

  test('findIndexOfPattern("59414")', () => {
    const result = findIndexOfPattern("59414");
    expect(result.index).toBe(2018);
  });

  test('findIndexOfPattern("891")', () => {
    const result = findIndexOfPattern("891");
    expect(result.index).toBe(12);
  });
});

describe("part1", () => {
  test(
    "input",
    async () => {
      expect(part1(await getInputFor(import.meta))).toBe(part1Answer);
    },
    { timeout: 10000 },
  );
});

describe("part2", () => {
  test(
    "input",
    async () => {
      expect(part2(await getInputFor(import.meta))).toBe(part2Answer);
    },
    { timeout: 360000 },
  );
});
