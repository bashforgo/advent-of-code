import { describe, expect, test } from "bun:test";
import { maxBy } from "@std/collections";
import { identity } from "@utilities/identity.ts";
import { getAnswersFor, getInputFor } from "@utilities/solution.ts";
import { part1, part2, play } from "./main.ts";

const { part1Answer, part2Answer } = await getAnswersFor<
  typeof import("./main.ts")
>(import.meta);

describe("play", () => {
  test("play(9, 25)", () => {
    const scoreBoard = play(9, 25);
    const maxScore = maxBy(scoreBoard, identity);
    expect(maxScore).toBe(32);
  });

  test("play(10, 1618)", () => {
    const scoreBoard = play(10, 1618);
    const maxScore = maxBy(scoreBoard, identity);
    expect(maxScore).toBe(8317);
  });

  test("play(13, 7999)", () => {
    const scoreBoard = play(13, 7999);
    const maxScore = maxBy(scoreBoard, identity);
    expect(maxScore).toBe(146373);
  });

  test("play(17, 1104)", () => {
    const scoreBoard = play(17, 1104);
    const maxScore = maxBy(scoreBoard, identity);
    expect(maxScore).toBe(2764);
  });

  test("play(21, 6111)", () => {
    const scoreBoard = play(21, 6111);
    const maxScore = maxBy(scoreBoard, identity);
    expect(maxScore).toBe(54718);
  });

  test("play(30, 5807)", () => {
    const scoreBoard = play(30, 5807);
    const maxScore = maxBy(scoreBoard, identity);
    expect(maxScore).toBe(37305);
  });
});

describe("part1", () => {
  test("input", async () => {
    expect(part1(await getInputFor(import.meta))).toBe(part1Answer);
  });
});

describe("part2", () => {
  test(
    "input",
    async () => {
      expect(part2(await getInputFor(import.meta))).toBe(part2Answer);
    },
    { timeout: 15000 },
  );
});
