import { maxBy } from "@std/collections";
import { countBy } from "@utilities/countBy";
import { identity } from "@utilities/identity";
import { run } from "@utilities/solution.ts";
import { throw_ } from "@utilities/throw";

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

function* robot(program: Iterable<string>) {
  let distance = 0;
  let current = INITIAL;
  yield [current, distance] as const;
  for (const target of program) {
    distance += DISTANCES.get(current)?.get(target) ?? throw_();
    current = target;
    yield [current, distance] as const;
  }
}

export const part1 = (input: string) => {
  const { program } = parseInput(input);
  let distance = Infinity;
  for ([, distance] of robot(program)) {
    // unused
  }
  return distance;
};

export const part2 = (input: string) => {
  const { program } = parseInput(input);
  let state: string;
  let distance = Infinity;
  function* rearrangedProgram() {
    const targetChoices = countBy(program, identity);
    while (targetChoices.size > 0) {
      const [farthestChoice, left] =
        maxBy(
          targetChoices,
          ([target]) => DISTANCES.get(state)?.get(target) ?? throw_(),
        ) ?? throw_();

      if (left <= 1) {
        targetChoices.delete(farthestChoice);
      } else {
        targetChoices.set(farthestChoice, left - 1);
      }

      yield farthestChoice;
    }
  }
  for ([state, distance] of robot(rearrangedProgram())) {
    // unused
  }
  return distance;
};

await run(import.meta, { part1, part2 });
