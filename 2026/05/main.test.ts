import { getAnswersFor, getInputFor } from "@utilities/solution.ts";
import { describe, expect, test } from "bun:test";
import { fancyMicrowave, iterate, parseInput, part1, part2 } from "./main.ts";

const { part1Answer, part2Answer } = await getAnswersFor<
  typeof import("./main.ts")
>(import.meta);

test("iterate", () => {
  expect([...iterate(["a", "b", "c"]).take(13)]).toEqual([
    ["a"],
    ["b"],
    ["c"],
    ["a", "a"],
    ["a", "b"],
    ["a", "c"],
    ["b", "a"],
    ["b", "b"],
    ["b", "c"],
    ["c", "a"],
    ["c", "b"],
    ["c", "c"],
    ["a", "a", "a"],
  ]);
});

describe("fancyMicrowave", () => {
  const buttons = (i: string) => parseInput(i).buttons;

  test("Append", () => {
    expect(fancyMicrowave(buttons("[3]"))).toBe(3);
    expect(fancyMicrowave(buttons("[3] [3]"))).toBe(33);
  });
  test("Multiply", () => {
    expect(fancyMicrowave(buttons("[*11]"))).toBe(0);
    expect(fancyMicrowave(buttons("[123] [*11]"))).toBe(1353);
  });
  test("Divide", () => {
    expect(fancyMicrowave(buttons("[118] [/7]"))).toBe(16);
    expect(fancyMicrowave(buttons("[118] [/7] [/7]"))).toBe(2);
  });
  test("Replace", () => {
    expect(fancyMicrowave(buttons("[101] [1->8]"))).toBe(808);
    expect(fancyMicrowave(buttons("[0->8]"))).toBe(8);
  });
  test("Octal", () => {
    expect(fancyMicrowave(buttons("[123] [oct]"))).toBe(173);
    expect(fancyMicrowave(buttons("[123] [oct] [oct]"))).toBe(255);
  });
  test("Backspace", () => {
    expect(fancyMicrowave(buttons("[26] [bksp]"))).toBe(2);
    expect(fancyMicrowave(buttons("[26] [bksp] [bksp]"))).toBe(0);
  });
  test("example", () => {
    expect(fancyMicrowave(buttons("[9] [oct] [bksp]"))).toBe(1);
    expect(fancyMicrowave(buttons("[9] [/2] [/2]"))).toBe(2);
    expect(fancyMicrowave(buttons("[9] [/2]"))).toBe(4);
    expect(fancyMicrowave(buttons("[9] [oct] [/2]"))).toBe(5);
    expect(fancyMicrowave(buttons("[9] [*9] [bksp]"))).toBe(8);
    expect(fancyMicrowave(buttons("[9]"))).toBe(9);
    expect(fancyMicrowave(buttons("[9] [oct]"))).toBe(11);
    expect(fancyMicrowave(buttons("[9] [oct] [oct]"))).toBe(13);
    expect(fancyMicrowave(buttons("[9] [/2] [*9]"))).toBe(36);
    expect(fancyMicrowave(buttons("[9] [*9] [/2]"))).toBe(40);
    expect(fancyMicrowave(buttons("[9] [9] [/2]"))).toBe(49);
    expect(fancyMicrowave(buttons("[9] [*9]"))).toBe(81);
    expect(fancyMicrowave(buttons("[9] [*9] [1->9]"))).toBe(89);
    expect(fancyMicrowave(buttons("[9] [9]"))).toBe(99);
    expect(fancyMicrowave(buttons("[9] [oct] [9]"))).toBe(119);
    expect(fancyMicrowave(buttons("[9] [*9] [oct]"))).toBe(121);
    expect(fancyMicrowave(buttons("[9] [9] [oct]"))).toBe(143);
    expect(fancyMicrowave(buttons("[9] [*9] [*9]"))).toBe(729);
    expect(fancyMicrowave(buttons("[9] [*9] [9]"))).toBe(819);
    expect(fancyMicrowave(buttons("[9] [9] [*9]"))).toBe(891);
    expect(fancyMicrowave(buttons("[9] [9] [9]"))).toBe(999);
  });
});

const example = `\
[9] [*9] [/2] [1->9] [oct] [bksp]
`;

describe("part1", () => {
  test("example", () => {
    expect(part1(example)).toBe(4268);
  });
  test("input", async () => {
    expect(part1(await getInputFor(import.meta))).toBe(part1Answer);
  });
});

describe("part2", () => {
  test("example", () => {
    expect(part2(example)).toBe(35332647);
  });
  test("input", async () => {
    expect(part2(await getInputFor(import.meta))).toBe(part2Answer);
  });
});
