import { describe, expect, test } from "bun:test";
import { getAnswersFor, getInputFor } from "@utilities/solution.ts";
import { part1, part2 } from "./main.ts";

const { part1Answer, part2Answer } = await getAnswersFor<
  typeof import("./main.ts")
>(import.meta);

const example1 = `\
1
10
100
2024
`;

const example2 = `\
1
2
3
2024
`;

describe("part1", () => {
  test("example", () => {
    expect(part1(example1)).toBe(37327623);
  });
  test(
    "input",
    async () => {
      expect(part1(await getInputFor(import.meta))).toBe(part1Answer);
    },
    { timeout: 10000 },
  );
});

describe("part2", () => {
  test("example", () => {
    expect(part2(example2)).toBe(23);
  });
  test(
    "input",
    async () => {
      expect(part2(await getInputFor(import.meta))).toBe(part2Answer);
    },
    { timeout: 400000 },
  );
});
