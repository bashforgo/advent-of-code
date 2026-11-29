import { range } from "@utilities/range.ts";
import { run } from "@utilities/solution.ts";

export const part1 = (input: string) => {
  const stepAheadBy = Number(input.trim());
  const buffer = [0];
  let currentPosition = 0;
  for (const i of range(1, 2017)) {
    currentPosition = ((currentPosition + stepAheadBy) % buffer.length) + 1;
    buffer.splice(currentPosition, 0, i);
  }
  return buffer[(currentPosition + 1) % buffer.length];
};

export const part2 = (input: string) => {
  const stepAheadBy = Number(input.trim());
  let currentPosition = 0;
  let valueAfterZero = 0;
  for (const i of range(1, 50_000_000)) {
    currentPosition = ((currentPosition + stepAheadBy) % i) + 1;
    if (currentPosition === 1) {
      valueAfterZero = i;
    }
  }
  return valueAfterZero;
};

await run(import.meta, { part1, part2 });
