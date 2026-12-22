import { dedent } from "@std/text/unstable-dedent";
import { point } from "@utilities/grid/Point.ts";
import { getAnswersFor, getInputFor } from "@utilities/solution.ts";
import { describe, expect, test } from "bun:test";
import {
  computePrintTime,
  inferTraces,
  parseInput,
  part1,
  part2,
  positionFactorOf,
} from "./main.ts";

const { part1Answer, part2Answer } = await getAnswersFor<
  typeof import("./main.ts")
>(import.meta);

const example = `\
...#..
......
F...F.
L..7..
......
...#..
`;

describe("inferTraces", () => {
  test("example", () => {
    const { board } = parseInput(example);
    const inferred = inferTraces(board);
    expect(inferred.map((r) => r.join("")).join("\n")).toBe(dedent`
      F-7#F7
      L.....
      F..JF.
      L..7..
      F.....
      L-J#LJ`);
  });
});

describe("positionFactor", () => {
  test("top left", () => {
    expect(positionFactorOf(point(0, 0))).toBe(1);
  });

  test("bottom left of 26 x 3", () => {
    expect(positionFactorOf(point(2, 25))).toBe(2026);
  });
});

describe("computePrintTime", () => {
  test("small", () => {
    const { board } = parseInput(dedent`
      F-7
      |#|
      L-J`);
    const time = computePrintTime(board);
    expect(time).toBe(50104);
  });
  test("large", () => {
    const input = dedent`
      ..........
      .|.F..|...
      ..|....-..
      ...L.F-..J
      L...#...-.
      .....-...|
      ..7#L..|..
      |.........
      ..||..-.-.
      ..........
      `;
    const { board } = parseInput(input);
    const inferred = inferTraces(board);
    expect(inferred.map((r) => r.join("")).join("\n")).toBe(dedent`
      F7F-.....7
      |||F..|L..
      ..||FJL-..
      ...LJF-..J
      L..7#L..-7
      F..JF-.F7|
      |F7#L..|||
      |||F...JLJ
      ||||..---7
      LJLJL----J`);
  });
});

describe("part1", () => {
  test("example", () => {
    expect(part1(example)).toBe(290521);
  });
  test("input", async () => {
    expect(part1(await getInputFor(import.meta))).toBe(part1Answer);
  });
});

describe.skip("part2", () => {
  test("example", () => {
    expect(part2(example)).toBe(0);
  });
  test.skip("input", async () => {
    expect(part2(await getInputFor(import.meta))).toBe(part2Answer);
  });
});
