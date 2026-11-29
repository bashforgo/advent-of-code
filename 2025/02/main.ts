import { sumOf } from "@std/collections";
import { identity } from "@utilities/identity.ts";
import { range } from "@utilities/range.ts";
import { run } from "@utilities/solution.ts";

interface Range {
  start: number;
  end: number;
}

const parseRanges = (input: string) =>
  input.split(",").map((part): Range => {
    const [start, end] = part.split("-").map(Number);
    return { start, end };
  });

const getAllIDs = (ranges: Range[]) =>
  ranges.flatMap(({ start, end }) => Array.from(range(start, end)));

export const part1 = (input: string) => {
  const allIDs = getAllIDs(parseRanges(input));
  const invalidIDRegExp = /^(\d+)\1$/;
  const invalidIDs = allIDs.filter((id) => invalidIDRegExp.test(String(id)));
  return sumOf(invalidIDs, identity);
};

export const part2 = (input: string) => {
  const allIDs = getAllIDs(parseRanges(input));
  const invalidIDRegExp = /^(\d+)\1{1,}$/;
  const invalidIDs = allIDs.filter((id) => invalidIDRegExp.test(String(id)));
  return sumOf(invalidIDs, identity);
};

await run(import.meta, { part1, part2 });
