import { describe, expect, test } from "bun:test";
import { getAnswersFor, getInputFor } from "@utilities/solution.ts";
import { part1, part2 } from "./main.ts";

const { part1Answer, part2Answer } = await getAnswersFor<
  typeof import("./main.ts")
>(import.meta);

const example = [
  "/->-\\        ",
  "|   |  /----\\",
  "| /-+--+-\\  |",
  "| | |  | v  |",
  "\\-+-/  \\-+--/",
  "  \\------/   ",
  "",
].join("\n");

const example2 = [
  "/>-<\\  ",
  "|   |  ",
  "| /<+-\\",
  "| | | v",
  "\\>+</ |",
  "  |   ^",
  "  \\<->/",
  "",
].join("\n");

describe("part1", () => {
  test("example", () => {
    expect(part1(example)).toBe("7,3");
  });
  test("input", async () => {
    expect(part1(await getInputFor(import.meta))).toBe(part1Answer);
  });
});

describe("part2", () => {
  test("example", () => {
    expect(part2(example2)).toBe("6,4");
  });
  test("input", async () => {
    expect(part2(await getInputFor(import.meta))).toBe(part2Answer);
  });
});
