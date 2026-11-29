import { run } from "@utilities/solution.ts";

const parseInstructions = (input: string) => {
  const lines = input.trim().split("\n");
  return lines.map(Number);
};

export const part1 = (input: string) => {
  const instructions = parseInstructions(input);
  let steps = 0;
  let pointer = 0;

  while (true) {
    const instruction = instructions[pointer];
    if (instruction == null) break;

    instructions[pointer] += 1;
    pointer += instruction;
    steps += 1;
  }

  return steps;
};

export const part2 = (input: string) => {
  const instructions = parseInstructions(input);
  let steps = 0;
  let pointer = 0;

  while (true) {
    const instruction = instructions[pointer];
    if (instruction == null) break;

    instructions[pointer] += instruction >= 3 ? -1 : 1;
    pointer += instruction;
    steps += 1;
  }

  return steps;
};

await run(import.meta, { part1, part2 });
