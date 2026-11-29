import { run } from "@utilities/solution.ts";

export const computeScore = (stream: string) => {
  let score = 0;
  let depth = 0;
  let garbage = false;
  let canceled = false;

  for (const char of stream) {
    switch (true) {
      case canceled:
        canceled = false;
        break;
      case char === "!":
        canceled = true;
        break;
      case garbage:
        garbage = char !== ">";
        break;
      case char === "<":
        garbage = true;
        break;
      case char === "{":
        depth++;
        break;
      case char === "}":
        score += depth;
        depth--;
        break;
    }
  }

  return score;
};

export const part1 = (input: string) => {
  const stream = input.trim();
  return computeScore(stream);
};

export const computeAmountOfGarbage = (stream: string) => {
  let amountOfGarbage = 0;
  let garbage = false;
  let canceled = false;

  for (const char of stream) {
    switch (true) {
      case canceled:
        canceled = false;
        break;
      case char === "!":
        canceled = true;
        break;
      case garbage:
        garbage = char !== ">";
        if (garbage) amountOfGarbage++;
        break;
      case char === "<":
        garbage = true;
        break;
    }
  }

  return amountOfGarbage;
};

export const part2 = (input: string) => {
  const stream = input.trim();
  return computeAmountOfGarbage(stream);
};

await run(import.meta, { part1, part2 });
