import { minBy, sumOf } from "@std/collections";
import { identity } from "@utilities/identity.ts";
import { run } from "@utilities/solution.ts";
import { throw_ } from "@utilities/throw.ts";

const parseBoxes = (input: string) =>
  input
    .trim()
    .split("\n")
    .map((line) => {
      const [length, width, height] = line.split("x").map(Number);
      return { length, width, height };
    });

export const part1 = (input: string) => {
  return sumOf(parseBoxes(input), ({ length, width, height }) => {
    const sides = [length * width, width * height, height * length];
    const smallestSide = minBy(sides, identity) ?? throw_();
    return sumOf(sides, (x) => 2 * x) + smallestSide;
  });
};

export const part2 = (input: string) => {
  return sumOf(parseBoxes(input), ({ length, width, height }) => {
    const [shortestPerimeter] = [
      2 * (length + width),
      2 * (width + height),
      2 * (height + length),
    ].sort((a, b) => a - b);
    const volume = length * width * height;
    return shortestPerimeter + volume;
  });
};

await run(import.meta, { part1, part2 });
