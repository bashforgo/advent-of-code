import { describe, expect, test } from "bun:test";
import { getAnswersFor, getInputFor } from "@utilities/solution.ts";
import { interpret, parseProgram, part1, part2 } from "./main.ts";

const { part1Answer, part2Answer } = await getAnswersFor<
  typeof import("./main.ts")
>(import.meta);

const example = `\
inc a
jio a, +2
tpl a
inc a
`;

describe("part1", () => {
  test("example", () => {
    expect(interpret(parseProgram(example)).a).toBe(2n);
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
