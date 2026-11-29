import { unreachable } from "@std/assert";
import { sumOf } from "@std/collections";
import { identity } from "@utilities/identity.ts";
import { repeat } from "@utilities/repeat.ts";
import { run } from "@utilities/solution.ts";

const parseDeltas = (input: string) => input.trim().split("\n").map(Number);

export const part1 = (input: string) => {
  const deltas = parseDeltas(input);
  return sumOf(deltas, identity);
};

export const part2 = (input: string) => {
  const deltas = parseDeltas(input);
  const repeatingDeltas = repeat(deltas, Infinity).flatMap(identity);
  const seen = new Set<number>();
  let sum = 0;
  for (const delta of repeatingDeltas) {
    sum += delta;
    if (seen.has(sum)) return sum;
    seen.add(sum);
  }
  unreachable();
};

await run(import.meta, { part1, part2 });
