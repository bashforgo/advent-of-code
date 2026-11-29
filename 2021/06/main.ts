import { sumOf } from "@std/collections";
import { countBy } from "@utilities/countBy.ts";
import { identity } from "@utilities/identity.ts";
import { run } from "@utilities/solution.ts";
import { throw_ } from "@utilities/throw.ts";

const parseFishes = (input: string) => {
  const inputNumbers = input.trim().split(",").map(Number);
  return countBy(inputNumbers, identity);
};

const step = (fishes: Map<number, number>): Map<number, number> => {
  const nextFishes = new Map<number, number>();

  const timers = Array.from(fishes.keys()).sort((a, b) => b - a);

  for (const timer of timers) {
    const numberOfFishes = fishes.get(timer) ?? throw_();

    if (timer === 0) {
      nextFishes.set(8, numberOfFishes);
      const sixes = nextFishes.get(6) ?? 0;
      nextFishes.set(6, sixes + numberOfFishes);
    } else {
      nextFishes.set(timer - 1, numberOfFishes);
    }
  }

  return nextFishes;
};

export const part1 = (input: string) => {
  let currentFishes = parseFishes(input);
  for (let i = 0; i < 80; i++) {
    currentFishes = step(currentFishes);
  }
  return sumOf(currentFishes.values(), identity);
};

export const part2 = (input: string) => {
  let currentFishes = parseFishes(input);
  for (let i = 0; i < 256; i++) {
    currentFishes = step(currentFishes);
  }
  return sumOf(currentFishes.values(), identity);
};

await run(import.meta, { part1, part2 });
