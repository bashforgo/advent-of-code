import { chunk } from "@std/collections";
import { transpose } from "@utilities/grid/transpose.ts";
import { run } from "@utilities/solution.ts";

const parseTriangleCandidates = (input: string) => {
  const lines = input.trim().split("\n");
  return lines.map((line) => line.trim().split(/\s+/g).map(Number));
};

export const part1 = (input: string) => {
  const triangleCandidates = parseTriangleCandidates(input);
  return triangleCandidates.filter(
    ([a, b, c]) => a + b > c && a + c > b && b + c > a,
  ).length;
};

export const part2 = (input: string) => {
  const triangleCandidates = parseTriangleCandidates(input);
  const verticalTriangleCandidates = chunk(
    transpose(triangleCandidates).flat(),
    3,
  );
  return verticalTriangleCandidates.filter(
    ([a, b, c]) => a + b > c && a + c > b && b + c > a,
  ).length;
};

await run(import.meta, { part1, part2 });
