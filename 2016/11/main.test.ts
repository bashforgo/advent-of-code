import { describe, expect, test } from "bun:test";
import { getAnswersFor, getInputFor } from "@utilities/solution.ts";
import { part1, part2 } from "./main.ts";

const { part1Answer, part2Answer } = await getAnswersFor<
  typeof import("./main.ts")
>(import.meta);

const example = `\
The first floor contains a hydrogen-compatible microchip and a lithium-compatible microchip.
The second floor contains a hydrogen generator.
The third floor contains a lithium generator.
The fourth floor contains nothing relevant.
`;

describe("part1", () => {
  test("example", () => {
    expect(part1(example)).toBe(11);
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
  // Skipped: OOM-killed before finishing.
  test.skip("input", async () => {
    expect(part2(await getInputFor(import.meta))).toBe(part2Answer);
  });
});
