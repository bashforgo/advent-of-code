import {
  maxOf,
  minOf,
  permutations,
  slidingWindows,
  sumOf,
} from "@std/collections";
import { ObjectMap } from "@utilities/ObjectMap.ts";
import { run } from "@utilities/solution.ts";
import { throw_ } from "@utilities/throw.ts";

const parseDistances = (input: string) => {
  const distances = ObjectMap.from(
    input
      .trim()
      .split("\n")
      .map((line) => {
        const [, from, to, distance] =
          line.match(/(\w+) to (\w+) = (\d+)/) ?? throw_();
        return [{ from, to }, Number(distance)] as const;
      }),
  );
  const getDistance = (from: string, to: string) =>
    distances.get({ from, to }) ??
    distances.get({ from: to, to: from }) ??
    throw_();

  const cities = new Set(
    distances.keys().flatMap(({ from, to }) => [from, to]),
  );

  return { getDistance, cities };
};

export const part1 = (input: string) => {
  const { getDistance, cities } = parseDistances(input);
  return minOf(permutations(Array.from(cities)), (path) =>
    sumOf(slidingWindows(path, 2), ([from, to]) => getDistance(from, to)),
  );
};

export const part2 = (input: string) => {
  const { getDistance, cities } = parseDistances(input);
  return maxOf(permutations(Array.from(cities)), (path) =>
    sumOf(slidingWindows(path, 2), ([from, to]) => getDistance(from, to)),
  );
};

await run(import.meta, { part1, part2 });
