import { describe, expect, test } from "bun:test";
import { getAnswersFor, getInputFor } from "@utilities/solution.ts";
import { part1, part2 } from "./main.ts";

const { part1Answer, part2Answer } = await getAnswersFor<
  typeof import("./main.ts")
>(import.meta);

const example = `\
3,4,1,5
`;

describe("part1", () => {
  test("example", () => {
    expect(part1(example, { listSize: 5 })).toBe(12);
  });
  test("input", async () => {
    expect(part1(await getInputFor(import.meta))).toBe(part1Answer);
  });
});

describe("part2", () => {
  test("example", () => {
    expect(part2(example)).toBe("4a19451b02fb05416d73aea0ec8c00c0");
  });
  test("empty string", () => {
    expect(part2("")).toBe("a2582a3a0e66e6e86e3812dcb672a272");
  });
  test("AoC 2017", () => {
    expect(part2("AoC 2017")).toBe("33efeb34ea91902bb2f59c9920caa6cd");
  });
  test("1,2,3", () => {
    expect(part2("1,2,3")).toBe("3efbe78a8d82f29979031a4aa0b16a9d");
  });
  test("1,2,4", () => {
    expect(part2("1,2,4")).toBe("63960835bcdc130f0b66d7ff4f6a5a8e");
  });
  test("input", async () => {
    expect(part2(await getInputFor(import.meta))).toBe(part2Answer);
  });
});
