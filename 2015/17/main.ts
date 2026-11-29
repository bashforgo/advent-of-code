import { minOf } from "@std/collections";
import { run } from "@utilities/solution.ts";

const parseContainers = (input: string) => {
  const lines = input.trim().split("\n");
  return lines.map(Number).sort((a, b) => b - a);
};

function* compositions(x: number, ys: number[]): Generator<number[]> {
  const ysThatFit = ys.filter((y) => y <= x);
  if (ysThatFit.length === 0) {
    return;
  }

  for (let i = 0; i < ysThatFit.length; i++) {
    const y = ysThatFit[i];
    if (y === x) {
      yield [y];
    } else {
      const withoutY = ysThatFit.slice(i + 1);
      for (const rest of compositions(x - y, withoutY)) {
        yield [y, ...rest];
      }
    }
  }
}

interface Options {
  target?: number;
}

export const part1 = (input: string, { target = 150 }: Options = {}) => {
  const containers = parseContainers(input);
  const combinations = Array.from(compositions(target, containers));
  return combinations.length;
};

export const part2 = (input: string, { target = 150 }: Options = {}) => {
  const containers = parseContainers(input);
  const combinations = Array.from(compositions(target, containers));
  const minimumNumberOfContainers = minOf(combinations, (c) => c.length);
  return combinations.filter((c) => c.length === minimumNumberOfContainers)
    .length;
};

await run(import.meta, { part1, part2 });
