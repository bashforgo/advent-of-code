import { maxBy } from "@std/collections";
import { ObjectSet } from "@utilities/ObjectSet.ts";
import { range } from "@utilities/range.ts";
import { run } from "@utilities/solution.ts";
import { throw_ } from "@utilities/throw.ts";

const parseBanks = (input: string) => input.trim().split("\t").map(Number);

const reallocationRoutine = (banks: number[]) => {
  const [maxBankIndex, maxBankValue] =
    maxBy(banks.entries(), ([, blocks]) => blocks) ?? throw_();

  const numberOfBanks = banks.length;
  banks[maxBankIndex] = 0;
  for (const i of range(1, maxBankValue)) {
    banks[(maxBankIndex + i) % numberOfBanks]++;
  }
};

const computeCycleLength = (banks: number[]) => {
  const seen = ObjectSet.from([banks]);

  let numberOfCycles = 0;
  while (true) {
    numberOfCycles++;

    reallocationRoutine(banks);

    if (seen.has(banks)) break;
    seen.add(banks);
  }

  return numberOfCycles;
};

export const part1 = (input: string) => {
  const banks = parseBanks(input);
  return computeCycleLength(banks);
};

export const part2 = (input: string) => {
  const banks = parseBanks(input);
  computeCycleLength(banks);
  return computeCycleLength(banks);
};

await run(import.meta, { part1, part2 });
