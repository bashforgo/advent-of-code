import { describe, expect, test } from "bun:test";
import { getAnswersFor, getInputFor } from "@utilities/solution.ts";
import { part1, part2 } from "./main.ts";

const { part1Answer, part2Answer } = await getAnswersFor<
  typeof import("./main.ts")
>(import.meta);

const example = `\
Disc #1 has 5 positions; at time=0, it is at position 4.
Disc #2 has 2 positions; at time=0, it is at position 1.
`;

describe("part1", () => {
  test("example", () => {
    expect(part1(example)).toBe(5);
  });
  test("input", async () => {
    expect(part1(await getInputFor(import.meta))).toBe(part1Answer);
  });
});

describe("part2", () => {
  test("input", async () => {
    expect(part2(await getInputFor(import.meta))).toBe(part2Answer);
  });
});
