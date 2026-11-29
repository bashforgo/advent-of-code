import { describe, expect, test } from "bun:test";
import { getAnswersFor, getInputFor } from "@utilities/solution.ts";
import { part1, part2 } from "./main.ts";

const { part1Answer, part2Answer } = await getAnswersFor<
  typeof import("./main.ts")
>(import.meta);

const example1 = `\
Register A: 729
Register B: 0
Register C: 0

Program: 0,1,5,4,3,0
`;

const example2 = `\
Register A: 2024
Register B: 0
Register C: 0

Program: 0,3,5,4,3,0
`;

describe("part1", () => {
  test("example 1", () => {
    expect(part1(example1)).toBe("4,6,3,5,6,3,5,2,1,0");
  });
  test("example 2", () => {
    expect(part1(example2)).toBe("5,7,3,0");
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
