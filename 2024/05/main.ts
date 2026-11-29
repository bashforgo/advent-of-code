import { partition, slidingWindows, sumOf } from "@std/collections";
import { mapMapValues } from "@utilities/mapMap.ts";
import { run } from "@utilities/solution.ts";
import { throw_ } from "@utilities/throw.ts";

const parsePageUpdates = (input: string) => {
  const [pageOrderingRulesString, pageUpdatesString] = input
    .trim()
    .split("\n\n");

  /** If `pageOrderingRules.get(A)?.has(B)` means page A should come before page B */
  const pageOrderingRules = mapMapValues(
    Map.groupBy(
      pageOrderingRulesString
        .split("\n")
        .map((line) => line.split("|").map(Number) as [number, number]),
      ([a]) => a,
    ),
    (bs) => new Set(bs.map(([, b]) => b)),
  );

  const comparePages = (a: number, b: number) => {
    if (pageOrderingRules.get(a)?.has(b)) return -1;
    if (pageOrderingRules.get(b)?.has(a)) return 1;
    return 0;
  };

  const pageUpdates = pageUpdatesString
    .split("\n")
    .map((line) => line.split(",").map(Number));

  const [pageUpdatesInCorrectOrder, pageUpdatesInWrongOrder] = partition(
    pageUpdates,
    (update) => {
      const pairs = slidingWindows(update, 2);
      return pairs.every(([a, b]) => comparePages(a, b) <= 0);
    },
  );

  return { comparePages, pageUpdatesInCorrectOrder, pageUpdatesInWrongOrder };
};

export const part1 = (input: string) => {
  const { pageUpdatesInCorrectOrder } = parsePageUpdates(input);
  return sumOf(
    pageUpdatesInCorrectOrder,
    (update) => update.at(update.length / 2) ?? throw_(),
  );
};

export const part2 = (input: string) => {
  const { comparePages, pageUpdatesInWrongOrder } = parsePageUpdates(input);
  return sumOf(
    pageUpdatesInWrongOrder,
    (update) => update.toSorted(comparePages).at(update.length / 2) ?? throw_(),
  );
};

await run(import.meta, { part1, part2 });
