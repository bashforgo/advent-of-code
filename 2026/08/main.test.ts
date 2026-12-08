import { getAnswersFor, getInputFor } from "@utilities/solution.ts";
import { describe, expect, test } from "bun:test";
import { part1, part2 } from "./main.ts";

const { part1Answer, part2Answer } = await getAnswersFor<
  typeof import("./main.ts")
>(import.meta);

const example = `\
Seed: abcde
Password start: 60
Password length: 8
`;

describe("part1", () => {
  test("example", () => {
    expect(part1(example)).toBe("dceacbed");
  });
  test("input", async () => {
    expect(part1(await getInputFor(import.meta))).toBe(part1Answer);
  });
});

describe("part2", () => {
  test("example", () => {
    expect(part2(example)).toBe("edebcaac");
  });
  test("input", async () => {
    expect(part2(await getInputFor(import.meta))).toBe(part2Answer);
  });
});
