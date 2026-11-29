import { sumOf } from "@std/collections";
import { run } from "@utilities/solution.ts";

export const part1 = (input: string) => {
  const ups = sumOf(input.trim(), (char) => (char === "(" ? 1 : 0));
  const downs = sumOf(input.trim(), (char) => (char === ")" ? 1 : 0));
  return ups - downs;
};

export const part2 = (input: string) => {
  let floor = 0;
  for (let i = 0; i < input.length; i++) {
    const char = input[i];
    if (char === "(") {
      floor++;
    }
    if (char === ")") {
      floor--;
    }
    if (floor === -1) {
      return i + 1;
    }
  }
};

await run(import.meta, { part1, part2 });
