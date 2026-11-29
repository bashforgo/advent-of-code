import { describe, expect, test } from "bun:test";
import { getAnswersFor, getInputFor } from "@utilities/solution.ts";
import { part1, part2 } from "./main.ts";

const { part1Answer, part2Answer } = await getAnswersFor<
  typeof import("./main.ts")
>(import.meta);

const example = `\
###########
#0.1.....2#
#.#######.#
#4.......3#
###########
`;

describe("part1", () => {
  test("example", () => {
    expect(part1(example)).toBe(14);
  });
  test("input", async () => {
    expect(part1(await getInputFor(import.meta))).toBe(part1Answer);
  });
});

describe("part2", () => {
  test(
    "input",
    async () => {
      expect(part2(await getInputFor(import.meta))).toBe(part2Answer);
    },
    { timeout: 10_000 },
  );
});
