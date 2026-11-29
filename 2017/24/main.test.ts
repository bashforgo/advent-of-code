import { describe, expect, test } from "bun:test";
import { getAnswersFor, getInputFor } from "@utilities/solution.ts";
import { part1, part2 } from "./main.ts";

const { part1Answer, part2Answer } = await getAnswersFor<
  typeof import("./main.ts")
>(import.meta);

const example = `\
0/2
2/2
2/3
3/4
3/5
0/1
10/1
9/10
`;

describe("part1", () => {
  test("example", () => {
    expect(part1(example)).toBe(31);
  });
  test(
    "input",
    async () => {
      expect(part1(await getInputFor(import.meta))).toBe(part1Answer);
    },
    { timeout: 45000 },
  );
});

describe("part2", () => {
  test("example", () => {
    expect(part2(example)).toBe(19);
  });
  test(
    "input",
    async () => {
      expect(part2(await getInputFor(import.meta))).toBe(part2Answer);
    },
    { timeout: 45000 },
  );
});
