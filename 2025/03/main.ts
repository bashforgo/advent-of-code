import { maxBy, sumOf } from "@std/collections";
import { range } from "@utilities/range.ts";
import { run } from "@utilities/solution.ts";
import { throw_ } from "@utilities/throw.ts";

const parseBanks = (input: string) => input.trim().split("\n");

export const part1 = (input: string) => {
  const banks = parseBanks(input);
  function* regExpsGenerator() {
    for (let i = 99; i >= 11; i--) {
      const digits = String(i).split("").join(".*");
      yield [i, new RegExp(digits)] as const;
    }
  }
  const regExps = Array.from(regExpsGenerator());

  return sumOf(
    banks,
    (bank) => regExps.find(([_, re]) => re.test(bank))?.[0] ?? throw_(),
  );
};

export const part2 = (input: string) => {
  const banks = parseBanks(input);
  const NUMBER_OF_PICKS = 12;
  const length = banks[0].length;

  return sumOf(banks, (bank) => {
    const digits = bank.split("").map(Number);

    let lastPickedIndex = -1;
    const pickedDigits: number[] = [];
    for (const pick of range(1, NUMBER_OF_PICKS)) {
      const [pickedIndex, pickedDigit] =
        maxBy(
          digits
            .entries()
            .drop(lastPickedIndex + 1)
            .take(length - (NUMBER_OF_PICKS - pick) - lastPickedIndex - 1),
          ([_, digit]) => digit,
        ) ?? throw_();
      lastPickedIndex = pickedIndex;
      pickedDigits.push(pickedDigit);
    }

    return Number(pickedDigits.join(""));
  });
};

await run(import.meta, { part1, part2 });
