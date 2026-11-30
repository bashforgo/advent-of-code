import { sumOf } from "@std/collections";
import { identity } from "@utilities/identity";
import { run } from "@utilities/solution.ts";

const parseInput = (input: string) => {
  const lines = input.trim().split("\n");
  const modules = lines.map(Number);
  return { modules };
};

export const computeFuelRequirement = (mass: number): number => {
  return Math.floor(mass / 3) - 2;
};

export const part1 = (input: string) => {
  const { modules } = parseInput(input);
  return sumOf(modules, computeFuelRequirement);
};

export const computeTotalFuelRequirement = (mass: number): number => {
  function* step(mass: number): Generator<number> {
    const fuel = computeFuelRequirement(mass);
    if (fuel > 0) {
      yield fuel;
      yield* step(fuel);
    }
  }
  return sumOf(step(mass), identity);
};

export const part2 = (input: string) => {
  const { modules } = parseInput(input);
  return sumOf(modules, computeTotalFuelRequirement);
};

await run(import.meta, { part1, part2 });
