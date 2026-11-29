import { countBy } from "@utilities/countBy.ts";
import { transpose } from "@utilities/grid/transpose.ts";
import { identity } from "@utilities/identity.ts";
import { run } from "@utilities/solution.ts";

const parseCharacterArrays = (input: string) => {
  const lines = input.trim().split("\n");
  return lines.map((line) => line.split(""));
};

export const part1 = (input: string) => {
  const positions = transpose(parseCharacterArrays(input));
  const positionCharacterFrequencies = positions.map((position) =>
    countBy(position, identity),
  );
  return positionCharacterFrequencies
    .map((frequency) => {
      const [[mostFrequentCharacter]] = frequency
        .entries()
        .toArray()
        .sort(([, a], [, b]) => b - a);
      return mostFrequentCharacter;
    })
    .join("");
};

export const part2 = (input: string) => {
  const positions = transpose(parseCharacterArrays(input));
  const positionCharacterFrequencies = positions.map((position) =>
    countBy(position, identity),
  );
  return positionCharacterFrequencies
    .map((frequency) => {
      const [[leastFrequentCharacter]] = frequency
        .entries()
        .toArray()
        .sort(([, a], [, b]) => a - b);
      return leastFrequentCharacter;
    })
    .join("");
};

await run(import.meta, { part1, part2 });
