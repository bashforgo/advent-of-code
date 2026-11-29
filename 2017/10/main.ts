import { knotHash } from "@utilities/2017/knotHash/knotHash.ts";
import { knotHashRound } from "@utilities/2017/knotHash/knotHashRound.ts";
import { run } from "@utilities/solution.ts";

interface Options {
  listSize?: number;
}

export const part1 = (input: string, { listSize = 256 }: Options = {}) => {
  const lengths = input.split(",").map(Number);
  const [a, b] = knotHashRound(lengths, listSize);
  return a * b;
};

export const part2 = (input: string) => {
  return knotHash(input.trim());
};

await run(import.meta, { part1, part2 });
