import { sumOf, unzip, zip } from "@std/collections";
import { identity } from "@utilities/identity.ts";
import { run } from "@utilities/solution.ts";

const parseLocationIds = (input: string) => {
  const [leftLocationIds, rightLocationIds] = unzip(
    input
      .split("\n")
      .filter(Boolean)
      .map(
        (line) =>
          line.split(" ").filter(Boolean).map(Number) as [number, number],
      ),
  );

  leftLocationIds.sort();
  rightLocationIds.sort();

  return [leftLocationIds, rightLocationIds] as const;
};

export const part1 = (input: string) => {
  const [leftLocationIds, rightLocationIds] = parseLocationIds(input);

  const distances = zip(leftLocationIds, rightLocationIds).map(
    ([left, right]) => Math.abs(left - right),
  );

  return sumOf(distances, identity);
};

export const part2 = (input: string) => {
  const [leftLocationIds, rightLocationIds] = parseLocationIds(input);

  const uniqueLeftLocationIds = Array.from(new Set(leftLocationIds));
  const instancesOfRightLocationIds = Map.groupBy(rightLocationIds, identity);

  let similarity = 0;
  for (const location of uniqueLeftLocationIds) {
    similarity +=
      location * (instancesOfRightLocationIds.get(location)?.length ?? 0);
  }
  return similarity;
};

await run(import.meta, { part1, part2 });
