import { dedent } from "@std/text/unstable-dedent";
import { getAnswersFor, getInputFor } from "@utilities/solution.ts";
import { describe, expect, test } from "bun:test";
import {
  computeMinimumNumberOfInstructionsForBarcode,
  part1,
  part2,
} from "./main.ts";

const { part1Answer, part2Answer } = await getAnswersFor<
  typeof import("./main.ts")
>(import.meta);

describe("computeMinimumNumberOfInstructionsForBarcode", () => {
  test.each([
    ["rgbrgbrgbr", 3],
    ["?rv", 2],
    ["o??v???y", 5],
    ["??bg?v??", 4],
    ["??b?????", 1],
    ["???", 1],
    ["?vrovvgb", 7],
    ["?b?rggov", 7],
    ["?o?ggy", 5],
  ])(
    "computeMinimumNumberOfInstructionsForBarcode(%s) should return %d",
    (barcode, expected) => {
      expect(computeMinimumNumberOfInstructionsForBarcode(barcode)).toBe(
        expected,
      );
    },
  );
});

describe("part1", () => {
  test("example", () => {
    const example = dedent`
      rgbrgbrgbr
      ?rv
      o??v???y
      ??bg?v??
      ??b?????
      ???
      `;
    expect(part1(example)).toBe(16);
  });
  test("input", async () => {
    expect(part1(await getInputFor(import.meta))).toBe(part1Answer);
  });
});

describe("part2", () => {
  test("example", () => {
    const example = dedent`
      rro??
      ?g
      ?g???
      ??r?????
      ??g?
      ??
      yy?v?o
      ???v
      b?g??
      ?y??v?or
      ????r?o
      ??
      ?????
      ?r??v?r
      `;
    expect(part2(example)).toBe(16);
  });
  test("input", async () => {
    expect(part2(await getInputFor(import.meta))).toBe(part2Answer);
  });
});
