import { sortBy } from "@std/collections";
import { run } from "@utilities/solution.ts";
import { throw_ } from "@utilities/throw.ts";

const parseInput = (input: string) => {
  const [line] = input.trim().split("\n");
  const program = line.split("");
  return { program };
};

const INITIAL = "r";
const TARGETS = ["r", "o", "y", "g", "b", "v"];
const DISTANCES = new Map(
  (function* () {
    const lookup = [...TARGETS, ...TARGETS];

    for (const [currentIndex, current] of TARGETS.entries()) {
      const ahead = lookup.slice(
        currentIndex + 1,
        currentIndex + 1 + TARGETS.length,
      );
      yield [
        current,
        new Map(ahead.map((target, index) => [target, index + 1])),
      ] as const;
    }
  })(),
);

function robot(program: Iterable<string>) {
  let distance = 0;
  let current = INITIAL;
  for (const target of program) {
    distance += DISTANCES.get(current)?.get(target) ?? throw_();
    current = target;
  }
  return distance;
}

export const part1 = (input: string) => {
  const { program } = parseInput(input);
  return robot(program);
};

export const part2 = (input: string) => {
  const { program } = parseInput(input);

  const order = [TARGETS[0], ...TARGETS.slice(1).reverse()];
  const indices = new Map(order.map((target, index) => [target, index]));
  const rearrangedProgram = sortBy(
    program,
    (target) => indices.get(target) ?? throw_(),
  );

  return robot(rearrangedProgram);
};

await run(import.meta, { part1, part2 });
