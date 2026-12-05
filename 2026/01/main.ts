import { sortBy } from "@std/collections";
import { countBy } from "@utilities/countBy.ts";
import { identity } from "@utilities/identity.ts";
import { productOf } from "@utilities/productOf.ts";
import { run } from "@utilities/solution.ts";

const parseInput = (input: string) => {
  const lines = input.trim().split("\n");
  const ids = lines.map(Number);
  return { ids };
};

export const part1 = (input: string) => {
  const { ids } = parseInput(input);
  const groups = countBy(ids, identity);
  const sortedGroups = sortBy(groups.entries(), ([, count]) => -count);
  return productOf(sortedGroups.slice(0, 3), ([id]) => id);
};

export const part2 = (input: string) => {
  const { ids } = parseInput(input);
  const groups = countBy(ids, identity);
  const sortedGroups = sortBy(groups.entries(), ([, count]) => count);
  return productOf(sortedGroups.slice(0, 3), ([id]) => id);
};

await run(import.meta, { part1, part2 });
