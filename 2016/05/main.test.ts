import { describe, expect, test } from "bun:test";
import { getAnswersFor, getInputFor } from "@utilities/solution.ts";
import { part1, part2 } from "./main.ts";

const { part1Answer, part2Answer } = await getAnswersFor<
  typeof import("./main.ts")
>(import.meta);

const example = `\
abc
`;

describe("part1", () => {
  test(
    "example",
    () => {
      expect(part1(example)).toBe("18f47a30");
    },
    { timeout: 120_000 },
  );
  test(
    "input",
    async () => {
      expect(part1(await getInputFor(import.meta))).toBe(part1Answer);
    },
    { timeout: 120_000 },
  );
});

describe("part2", () => {
  test(
    "example",
    () => {
      expect(part2(example)).toBe("05ace8e3");
    },
    { timeout: 120_000 },
  );
  test(
    "input",
    async () => {
      expect(part2(await getInputFor(import.meta))).toBe(part2Answer);
    },
    { timeout: 120_000 },
  );
});
