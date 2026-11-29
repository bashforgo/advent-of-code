import { sumOf } from "@std/collections";
import { ascend } from "@std/data-structures";
import { run } from "@utilities/solution.ts";

interface Range {
  start: number;
  end: number;
}

const parseInput = (input: string) => {
  const [inputFreshRanges, inputIngredients] = input.trim().split("\n\n");

  const freshRanges = inputFreshRanges.split("\n").map((line): Range => {
    const [start, end] = line.split("-").map(Number);
    return { start, end };
  });

  const freshRangesSortedByStart = freshRanges.toSorted(
    (a, b) => ascend(a.start, b.start) || ascend(a.end, b.end),
  );

  const ingredients = inputIngredients.split("\n").map(Number);

  return { freshRangesSortedByStart, ingredients };
};

const findFreshRange = (
  freshRangesSortedByStart: Range[],
  ingredient: number,
) =>
  freshRangesSortedByStart
    .values()
    .filter(({ start }) => start <= ingredient)
    .find(({ end }) => end >= ingredient);

export const part1 = (input: string) => {
  const { freshRangesSortedByStart, ingredients } = parseInput(input);
  return sumOf(ingredients, (ingredient) =>
    findFreshRange(freshRangesSortedByStart, ingredient) != null ? 1 : 0,
  );
};

export const part2 = (input: string) => {
  const { freshRangesSortedByStart } = parseInput(input);
  let ingredient = freshRangesSortedByStart[0].start;
  let numberOfFreshIngredients = 0;

  while (true) {
    const range = findFreshRange(freshRangesSortedByStart, ingredient);

    if (range == null) {
      const nextRange = freshRangesSortedByStart.find(
        ({ start }) => start > ingredient,
      );
      if (nextRange == null) break;
      ingredient = nextRange.start;
    } else {
      numberOfFreshIngredients += range.end - ingredient + 1;
      ingredient = range.end + 1;
    }
  }

  return numberOfFreshIngredients;
};

await run(import.meta, { part1, part2 });
