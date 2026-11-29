import { describe, expect, test } from "bun:test";
import { getAnswersFor, getInputFor } from "@utilities/solution.ts";
import {
  calculateChecksum,
  modifiedDragonCurve,
  part1,
  part2,
} from "./main.ts";

const { part1Answer, part2Answer } = await getAnswersFor<
  typeof import("./main.ts")
>(import.meta);

const example = `\
10000
`;

describe("modifiedDragonCurve", () => {
  test.each([
    ["1", "100"],
    ["0", "001"],
    ["11111", "11111000000"],
    ["111100001010", "1111000010100101011110000"],
  ])("modifiedDragonCurve(%p)", (input, expected) => {
    expect(modifiedDragonCurve(input)).toBe(expected);
  });
});

describe("calculateChecksum", () => {
  test.each([
    ["110010110100", "100"],
    ["110101", "100"],
  ])("calculateChecksum(%p)", (input, expected) => {
    expect(calculateChecksum(input)).toBe(expected);
  });
});

describe("part1", () => {
  test("example", () => {
    expect(part1(example, { diskLength: 20 })).toBe("01100");
  });
  test("input", async () => {
    expect(part1(await getInputFor(import.meta))).toBe(part1Answer);
  });
});

describe("part2", () => {
  test("example", () => {
    expect(part2(example, { diskLength: 20 })).toBe("01100");
  });
  test(
    "input",
    async () => {
      expect(part2(await getInputFor(import.meta))).toBe(part2Answer);
    },
    { timeout: 15_000 },
  );
});
