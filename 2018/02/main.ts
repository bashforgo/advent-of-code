import { slidingWindows, zip } from "@std/collections";
import { levenshteinDistance } from "@std/text";
import { countBy } from "@utilities/countBy.ts";
import { identity } from "@utilities/identity.ts";
import { run } from "@utilities/solution.ts";

const parseIds = (input: string) => input.trim().split("\n");

export const part1 = (input: string) => {
  const ids = parseIds(input);
  const counts = ids.map((id) => countBy(id, identity));
  const twos = counts.filter((c) =>
    c.entries().some(([, v]) => v === 2),
  ).length;
  const threes = counts.filter((c) =>
    c.entries().some(([, v]) => v === 3),
  ).length;
  return twos * threes;
};

export const part2 = (input: string) => {
  const ids = parseIds(input);
  const sorted = [...ids].sort();
  const [[a, b]] = slidingWindows(sorted, 2).filter(
    ([a, b]) => levenshteinDistance(a, b) === 1,
  );
  return zip(a.split(""), b.split(""))
    .filter(([a, b]) => a === b)
    .map(([a]) => a)
    .join("");
};

await run(import.meta, { part1, part2 });
