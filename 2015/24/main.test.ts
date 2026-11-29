import { describe, expect, test } from "bun:test";
import { getAnswersFor, getInputFor } from "@utilities/solution.ts";
import { part1, part2 } from "./main.ts";

const { part1Answer, part2Answer } = await getAnswersFor<
  typeof import("./main.ts")
>(import.meta);

const example = `\
1
2
3
4
5
7
8
9
10
11
`;

describe("part1", () => {
  test("example", () => {
    expect(part1(example)).toBe(99);
  });
  test(
    "input",
    async () => {
      expect(part1(await getInputFor(import.meta))).toBe(part1Answer);
    },
    { timeout: 20_000 },
  );
});

describe("part2", () => {
  test("example", () => {
    expect(part2(example)).toBe(44);
  });
  test(
    "input",
    async () => {
      expect(part2(await getInputFor(import.meta))).toBe(part2Answer);
    },
    { timeout: 10_000 },
  );
});
