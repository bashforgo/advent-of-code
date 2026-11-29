import { describe, expect, test } from "bun:test";
import { getAnswersFor, getInputFor } from "@utilities/solution.ts";
import {
  Opcode,
  parseInput,
  part1,
  part2,
  possibleOpcodesForSample,
} from "./main.ts";

const { part1Answer, part2Answer } = await getAnswersFor<
  typeof import("./main.ts")
>(import.meta);

const example = `\
Before: [3, 2, 1, 1]
9 2 1 2
After:  [3, 2, 2, 1]
`;

test("parseInput(example)", () => {
  const [samples, program] = parseInput(example);
  expect(samples).toEqual([
    {
      before: [3, 2, 1, 1],
      instruction: [9, 2, 1, 2],
      after: [3, 2, 2, 1],
    },
  ]);
  expect(program).toEqual([]);
});

test("possibleOpcodesForSample(example)", () => {
  const [[sample]] = parseInput(example);
  expect([...possibleOpcodesForSample(sample)]).toEqual([
    Opcode.addi,
    Opcode.mulr,
    Opcode.seti,
  ]);
});

describe("part1", () => {
  test("example", () => {
    expect(part1(example)).toBe(1);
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
