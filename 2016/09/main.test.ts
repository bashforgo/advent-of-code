import { describe, expect, test } from "bun:test";
import { getAnswersFor, getInputFor } from "@utilities/solution.ts";
import {
  decompress,
  decompressRecursive,
  decompressRecursiveLength,
  part1,
  part2,
} from "./main.ts";

const { part1Answer, part2Answer } = await getAnswersFor<
  typeof import("./main.ts")
>(import.meta);

describe("decompress", () => {
  test.each([
    ["ADVENT", "ADVENT"],
    ["A(1x5)BC", "ABBBBBC"],
    ["(3x3)XYZ", "XYZXYZXYZ"],
    ["A(2x2)BCD(2x2)EFG", "ABCBCDEFEFG"],
    ["(6x1)(1x3)A", "(1x3)A"],
    ["X(8x2)(3x3)ABCY", "X(3x3)ABC(3x3)ABCY"],
  ])("decompress(%p)", (input, expected) => {
    expect(decompress(input)).toBe(expected);
  });
});

describe("decompressRecursive", () => {
  test('decompressRecursive("(3x3)XYZ")', () => {
    expect(decompressRecursive("(3x3)XYZ")).toBe("XYZXYZXYZ");
  });
  test('decompressRecursive("X(8x2)(3x3)ABCY")', () => {
    expect(decompressRecursive("X(8x2)(3x3)ABCY")).toBe("XABCABCABCABCABCABCY");
  });
  test('decompressRecursive("(27x12)(20x12)(13x14)(7x10)(1x12)A")', () => {
    expect(decompressRecursive("(27x12)(20x12)(13x14)(7x10)(1x12)A")).toBe(
      "A".repeat(241920),
    );
  });
  test('decompressRecursive("(25x3)(3x3)ABC(2x3)XY(5x2)PQRSTX(18x9)(3x2)TWO(5x7)SEVEN")', () => {
    expect(
      decompressRecursive(
        "(25x3)(3x3)ABC(2x3)XY(5x2)PQRSTX(18x9)(3x2)TWO(5x7)SEVEN",
      ).length,
    ).toBe(445);
  });
});

describe("decompressRecursiveLength", () => {
  test.each([
    ["(3x3)XYZ", 9],
    ["X(8x2)(3x3)ABCY", 20],
    ["(27x12)(20x12)(13x14)(7x10)(1x12)A", 241920],
    ["(25x3)(3x3)ABC(2x3)XY(5x2)PQRSTX(18x9)(3x2)TWO(5x7)SEVEN", 445],
  ])("decompressRecursiveLength(%p)", (input, expected) => {
    expect(decompressRecursiveLength(input)).toBe(expected);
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
