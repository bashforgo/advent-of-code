import { memoize } from "@std/cache";
import { sumOf } from "@std/collections";
import { run } from "@utilities/solution.ts";

const parseInput = (input: string) => {
  const [towelPatternsString, desiredDesignsString] = input
    .trim()
    .split("\n\n");
  const towelPatterns = towelPatternsString.split(", ");
  const desiredDesigns = desiredDesignsString.split("\n");
  return { towelPatterns, desiredDesigns };
};

export const part1 = (input: string) => {
  const { towelPatterns, desiredDesigns } = parseInput(input);

  const possiblePatternsRegExp = new RegExp(`^(${towelPatterns.join("|")})+$`);
  const possiblePatterns = desiredDesigns.filter((line) =>
    possiblePatternsRegExp.test(line),
  );

  return possiblePatterns.length;
};

// eslint-disable-next-line @typescript-eslint/no-unused-vars -- kept for debugging
function* allSplits(string: string): Generator<string[]> {
  yield [string];
  if (string.length === 0) {
    return;
  } else {
    for (let i = 1; i < string.length; i++) {
      const prefix = string.slice(0, i);
      const suffix = string.slice(i);
      for (const suffixSplits of allSplits(suffix)) {
        yield [prefix, ...suffixSplits];
      }
    }
  }
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars -- kept for debugging
function* towelPatternSplits(
  towelPatternsSet: Set<string>,
  string: string,
): Generator<string[]> {
  if (string.length === 0) {
    yield [];
  } else {
    if (towelPatternsSet.has(string)) yield [string];
    for (let i = 1; i < string.length; i++) {
      const prefix = string.slice(0, i);
      if (!towelPatternsSet.has(prefix)) continue;

      const suffix = string.slice(i);
      for (const suffixSplits of towelPatternSplits(towelPatternsSet, suffix)) {
        yield [prefix, ...suffixSplits];
      }
    }
  }
}

export const part2 = (input: string) => {
  const { towelPatterns, desiredDesigns } = parseInput(input);

  const towelPatternsSet = new Set(towelPatterns);

  const countTowelPatternSplits = memoize((string: string): number => {
    if (string.length === 0) return 0;

    let result = 0;
    if (towelPatternsSet.has(string)) result++;

    for (let i = 1; i < string.length; i++) {
      const prefix = string.slice(0, i);
      if (!towelPatternsSet.has(prefix)) continue;

      const suffix = string.slice(i);
      result += countTowelPatternSplits(suffix);
    }

    return result;
  });

  return sumOf(desiredDesigns, (d) => countTowelPatternSplits(d));
};

await run(import.meta, { part1, part2 });
