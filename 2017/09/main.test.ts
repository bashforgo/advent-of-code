import { describe, expect, test } from "bun:test";
import { getAnswersFor, getInputFor } from "@utilities/solution.ts";
import { computeAmountOfGarbage, computeScore, part1, part2 } from "./main.ts";

const { part1Answer, part2Answer } = await getAnswersFor<
  typeof import("./main.ts")
>(import.meta);

describe("computeScore", () => {
  test("{}", () => {
    expect(computeScore("{}")).toBe(1);
  });

  test("{{{}}}", () => {
    expect(computeScore("{{{}}}")).toBe(6);
  });

  test("{{},{}}", () => {
    expect(computeScore("{{},{}}")).toBe(5);
  });

  test("{{{},{},{{}}}}", () => {
    expect(computeScore("{{{},{},{{}}}}")).toBe(16);
  });

  test("{<a>,<a>,<a>,<a>}", () => {
    expect(computeScore("{<a>,<a>,<a>,<a>}")).toBe(1);
  });

  test("{{<ab>},{<ab>},{<ab>},{<ab>}}", () => {
    expect(computeScore("{{<ab>},{<ab>},{<ab>},{<ab>}}")).toBe(9);
  });

  test("{{<!!>},{<!!>},{<!!>},{<!!>}}", () => {
    expect(computeScore("{{<!!>},{<!!>},{<!!>},{<!!>}}")).toBe(9);
  });

  test("{{<a!>},{<a!>},{<a!>},{<ab>}}", () => {
    expect(computeScore("{{<a!>},{<a!>},{<a!>},{<ab>}}")).toBe(3);
  });
});

describe("computeAmountOfGarbage", () => {
  test("<>", () => {
    expect(computeAmountOfGarbage("<>")).toBe(0);
  });

  test("<random characters>", () => {
    expect(computeAmountOfGarbage("<random characters>")).toBe(17);
  });

  test("<<<<>", () => {
    expect(computeAmountOfGarbage("<<<<>")).toBe(3);
  });

  test("<{!>}>", () => {
    expect(computeAmountOfGarbage("<{!>}>")).toBe(2);
  });

  test("<!!>", () => {
    expect(computeAmountOfGarbage("<!!>")).toBe(0);
  });

  test("<!!!>>", () => {
    expect(computeAmountOfGarbage("<!!!>>")).toBe(0);
  });

  test('<{o"i!a,<{i<a>', () => {
    expect(computeAmountOfGarbage('<{o"i!a,<{i<a>')).toBe(10);
  });
});

describe("part1", () => {
  test("input", async () => {
    expect(part1(await getInputFor(import.meta))).toBe(part1Answer);
  });
});

describe("part2", () => {
  test("input", async () => {
    expect(part2(await getInputFor(import.meta))).toBe(part2Answer);
  });
});
