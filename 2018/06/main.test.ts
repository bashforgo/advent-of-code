import { describe, expect, test } from "bun:test";
import { getAnswersFor, getInputFor } from "@utilities/solution.ts";
import { part1, part2 } from "./main.ts";

const { part1Answer, part2Answer } = await getAnswersFor<
  typeof import("./main.ts")
>(import.meta);

const example = `\
1, 1
1, 6
8, 3
3, 4
5, 5
8, 9
`;

describe("part1", () => {
  test("example", () => {
    expect(part1(example)).toBe(17);
  });
  test(
    "input",
    async () => {
      expect(part1(await getInputFor(import.meta))).toBe(part1Answer);
    },
    { timeout: 15000 },
  );
});

describe("part2", () => {
  test("example", () => {
    expect(part2(example, { maxDistance: 32 })).toBe(16);
  });
  test("input", async () => {
    expect(part2(await getInputFor(import.meta))).toBe(part2Answer);
  });
});
