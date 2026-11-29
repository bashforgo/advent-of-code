import { describe, expect, test } from "bun:test";
import { getAnswersFor, getInputFor } from "@utilities/solution.ts";
import { part1, part2 } from "./main.ts";

const { part1Answer, part2Answer } = await getAnswersFor<
  typeof import("./main.ts")
>(import.meta);

const example = `\
abcdef
bababc
abbcde
abcccd
aabcdd
abcdee
ababab
`;

const example2 = `\
abcde
fghij
klmno
pqrst
fguij
axcye
wvxyz
`;

describe("part1", () => {
  test("example", () => {
    expect(part1(example)).toBe(12);
  });
  test("input", async () => {
    expect(part1(await getInputFor(import.meta))).toBe(part1Answer);
  });
});

describe("part2", () => {
  test("example", () => {
    expect(part2(example)).toBe("abcde");
  });
  test("example 2", () => {
    expect(part2(example2)).toBe("fgij");
  });
  test("input", async () => {
    expect(part2(await getInputFor(import.meta))).toBe(part2Answer);
  });
});
