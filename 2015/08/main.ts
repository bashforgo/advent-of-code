import { sumOf } from "@std/collections";
import { run } from "@utilities/solution.ts";

const parseStrings = (input: string) => input.trim().split("\n");

export const part1 = (input: string) => {
  const strings = parseStrings(input);
  const codeSpace = sumOf(strings, (string) => string.length);
  const memorySpace = sumOf(strings, (string) => {
    const parsed = JSON.parse(
      string.replaceAll(/\\x([\da-f]{2})/g, "\\u00$1"),
    ) as string;
    return parsed.length;
  });
  return codeSpace - memorySpace;
};

export const part2 = (input: string) => {
  const strings = parseStrings(input);
  const codeSpace = sumOf(strings, (string) => string.length);
  const encodedSpace = sumOf(
    strings,
    (string) => JSON.stringify(string).length,
  );
  return encodedSpace - codeSpace;
};

await run(import.meta, { part1, part2 });
