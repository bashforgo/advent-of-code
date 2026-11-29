import { describe, expect, test } from "bun:test";
import { getAnswersFor, getInputFor } from "@utilities/solution.ts";
import { part1, part2 } from "./main.ts";

const { part1Answer, part2Answer } = await getAnswersFor<
  typeof import("./main.ts")
>(import.meta);

const example = `\
123 328  51 64 \n\
 45 64  387 23 \n\
  6 98  215 314\n\
*   +   *   +  \n\
`;

describe("part1", () => {
  test("example", () => {
    expect(part1(example)).toBe(4277556);
  });
  test("input", async () => {
    expect(part1(await getInputFor(import.meta))).toBe(part1Answer);
  });
});

describe("part2", () => {
  test("example", () => {
    expect(part2(example)).toBe(3263827);
  });
  test("input", async () => {
    expect(part2(await getInputFor(import.meta))).toBe(part2Answer);
  });
});
