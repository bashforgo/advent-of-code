import { describe, expect, test } from "bun:test";
import { getAnswersFor, getInputFor } from "@utilities/solution.ts";
import { divisorsOf, part1, part2 } from "./main.ts";

const { part1Answer, part2Answer } = await getAnswersFor<
  typeof import("./main.ts")
>(import.meta);

test("divisorsOf", () => {
  expect([...divisorsOf(1)]).toEqual([1]);
  expect([...divisorsOf(2)]).toEqual([1, 2]);
  expect([...divisorsOf(3)]).toEqual([1, 3]);
  expect([...divisorsOf(4)]).toEqual([1, 2, 4]);
});

const example = `\
150
`;

describe("part1", () => {
  test("example", () => {
    expect(part1(example)).toBe(8);
  });
  test(
    "input",
    async () => {
      expect(part1(await getInputFor(import.meta))).toBe(part1Answer);
    },
    { timeout: 30_000 },
  );
});

describe("part2", () => {
  test("example", () => {
    expect(part2(example)).toBe(8);
  });
  test(
    "input",
    async () => {
      expect(part2(await getInputFor(import.meta))).toBe(part2Answer);
    },
    { timeout: 30_000 },
  );
});
