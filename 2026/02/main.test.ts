import { getAnswersFor, getInputFor } from "@utilities/solution.ts";
import { describe, expect, test } from "bun:test";
import { part1, part2 } from "./main.ts";

const { part1Answer, part2Answer } = await getAnswersFor<
  typeof import("./main.ts")
>(import.meta);

describe("part1", () => {
  test.each([
    ["obbvb", 16],
    ["roygbv", 11],
    ["vbgyor", 30],
    ["vvvvvv", 35],
  ])("example %s", (example, expected) => {
    expect(part1(example)).toBe(expected);
  });
  test("input", async () => {
    expect(part1(await getInputFor(import.meta))).toBe(part1Answer);
  });
});

describe("part2", () => {
  test.each([
    ["rybryb", 32],
    ["vrvbvg", 33],
    ["groovyyoyo", 55],
    ["roygbvroygbvroygbv", 103],
  ])("example %s", (example, expected) => {
    expect(part2(example)).toBe(expected);
  });
  test("input", async () => {
    expect(part2(await getInputFor(import.meta))).toBe(part2Answer);
  });
});
