import { ascend } from "@std/data-structures";
import { run } from "@utilities/solution.ts";

interface Range {
  start: number;
  end: number;
}

const parseRanges = (input: string) => {
  const lines = input.trim().split("\n");
  return lines
    .map((line): Range => {
      const [start, end] = line.split("-").map(Number);
      return { start, end };
    })
    .toSorted((a, b) => ascend(a.start, b.start));
};

const findBlockingRange = (ranges: Range[], ip: number): Range | undefined => {
  return ranges.find(({ start, end }) => start <= ip && ip <= end);
};

export const part1 = (input: string) => {
  const ranges = parseRanges(input);
  let ip = 0;
  while (true) {
    const blockingRange = findBlockingRange(ranges, ip);
    if (blockingRange == null) return ip;
    ip = blockingRange.end + 1;
  }
};

interface Options {
  numberOfIps?: number;
}

export const part2 = (
  input: string,
  { numberOfIps = 2 ** 32 }: Options = {},
) => {
  const ranges = parseRanges(input);
  let numberOfAllowedIps = 0;
  let ip = 0;
  while (ip < numberOfIps) {
    const blockingRange = findBlockingRange(ranges, ip);
    if (blockingRange == null) {
      numberOfAllowedIps++;
      ip++;
    } else {
      ip = blockingRange.end + 1;
    }
  }
  return numberOfAllowedIps;
};

await run(import.meta, { part1, part2 });
