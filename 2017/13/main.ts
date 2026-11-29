import { sumOf } from "@std/collections";
import { range } from "@utilities/range.ts";
import { run } from "@utilities/solution.ts";

interface Scanner {
  depth: number;
  range: number;
}

const parseScanners = (input: string): Scanner[] => {
  const lines = input.trim().split("\n");
  return lines.map((line) => {
    const [depth, range] = line.split(": ").map(Number);
    return { depth, range };
  });
};

const computeScannerDepthAtTime = (scanner: Scanner, time: number) => {
  const cycleTime = scanner.range * 2 - 2;
  const cyclePosition = time % cycleTime;
  return cyclePosition < scanner.range
    ? cyclePosition
    : cycleTime - cyclePosition;
};

export const part1 = (input: string) => {
  const scanners = parseScanners(input);
  return sumOf(scanners, (scanner) =>
    computeScannerDepthAtTime(scanner, scanner.depth) === 0
      ? scanner.depth * scanner.range
      : 0,
  );
};

export const part2 = (input: string) => {
  const scanners = parseScanners(input);
  return range(1, Infinity).find((delay) =>
    scanners.every(
      (scanner) =>
        computeScannerDepthAtTime(scanner, scanner.depth + delay) !== 0,
    ),
  );
};

await run(import.meta, { part1, part2 });
