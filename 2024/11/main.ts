import { memoize } from "@std/cache";
import { sumOf } from "@std/collections";
import { getNumberOfDigits } from "@utilities/getNumberOfDigits.ts";
import { run } from "@utilities/solution.ts";
import { splitNumber } from "@utilities/splitNumber.ts";

const parseStones = (input: string) => input.trim().split(" ").map(Number);

const blink = memoize((stone: number, times: number): number => {
  if (times === 0) return 1;

  if (stone === 0) return blink(1, times - 1);

  const numberOfDigits = getNumberOfDigits(stone);
  if (numberOfDigits % 2 === 0) {
    const [leftStone, rightStone] = splitNumber(stone, numberOfDigits / 2);
    return blink(leftStone, times - 1) + blink(rightStone, times - 1);
  }

  return blink(stone * 2024, times - 1);
});

export const part1 = (input: string) =>
  sumOf(parseStones(input), (stone) => blink(stone, 25));

export const part2 = (input: string) =>
  sumOf(parseStones(input), (stone) => blink(stone, 75));

await run(import.meta, { part1, part2 });
