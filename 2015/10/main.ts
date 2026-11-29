import { run } from "@utilities/solution.ts";

const lookAndSay = (input: string) => {
  let result = "";
  let current = input[0];
  let count = 1;
  for (let i = 1; i < input.length; i++) {
    if (input[i] === current) {
      count++;
    } else {
      result += `${String(count)}${current}`;
      current = input[i];
      count = 1;
    }
  }
  result += `${String(count)}${current}`;

  return result;
};

export const part1 = (input: string) => {
  let current = input.trim();
  for (let i = 0; i < 40; i++) {
    current = lookAndSay(current);
  }

  return current.length;
};

export const part2 = (input: string) => {
  let current = input.trim();
  for (let i = 0; i < 50; i++) {
    current = lookAndSay(current);
  }

  return current.length;
};

await run(import.meta, { part1, part2 });
