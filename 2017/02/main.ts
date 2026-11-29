import { maxOf, minOf, sumOf } from "@std/collections";
import { ascend } from "@std/data-structures";
import { pickN } from "@utilities/pickN.ts";
import { identity } from "@utilities/identity.ts";
import { run } from "@utilities/solution.ts";
import { throw_ } from "@utilities/throw.ts";

const parseCells = (input: string) => {
  const lines = input.trim().split("\n");
  return lines.map((line) => line.split(/\s+/).map((c) => Number(c)));
};

export const part1 = (input: string) => {
  const cells = parseCells(input);
  return sumOf(cells, (row) => {
    const min = minOf(row, identity) ?? throw_();
    const max = maxOf(row, identity) ?? throw_();
    return max - min;
  });
};

export const part2 = (input: string) => {
  const cells = parseCells(input);
  return sumOf(cells, (row) => {
    const [low, high] =
      pickN(row.toSorted(ascend), 2).find(([low, high]) => high % low === 0) ??
      throw_();
    return high / low;
  });
};

await run(import.meta, { part1, part2 });
