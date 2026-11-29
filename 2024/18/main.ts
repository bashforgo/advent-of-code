import { dijkstras } from "@utilities/dijkstras.ts";
import { getAdjacentPoints } from "@utilities/grid/getAdjacentPoints.ts";
import { isInBoundsRaw } from "@utilities/grid/isInBounds.ts";
import { Point, point } from "@utilities/grid/Point.ts";
import { ObjectSet } from "@utilities/ObjectSet.ts";
import { run } from "@utilities/solution.ts";
import { throw_ } from "@utilities/throw.ts";

interface Options {
  size?: number;
  numberOfBytes?: number;
}

const parseBytes = (input: string) =>
  input
    .trim()
    .split("\n")
    .map((line) => {
      const [x, y] = line.split(",").map(Number);
      return point(x, y);
    });

// eslint-disable-next-line @typescript-eslint/no-unused-vars -- kept for debugging
const printMap = (points: Point[], size: number) => {
  const width = size + 1;
  const height = size + 1;

  for (let y = 0; y < height; y++) {
    const row = [];
    for (let x = 0; x < width; x++) {
      row.push(points.some((p) => p.x === x && p.y === y) ? "#" : ".");
    }
    console.log(row.join(""));
  }
};

const getDistances = (bytes: Point[], size: number) => {
  const set = ObjectSet.from(bytes);

  const { distances } = dijkstras(
    point(0, 0),
    (p) =>
      Array.from(getAdjacentPoints(p))
        .filter((p) => isInBoundsRaw(size + 1, size + 1, p))
        .filter((p) => !set.has(p)),
    () => 1,
  );

  return distances;
};

export const part1 = (
  input: string,
  { size = 70, numberOfBytes = 1024 }: Options = {},
) => {
  const bytes = parseBytes(input);
  const firstBytes = bytes.slice(0, numberOfBytes);
  const distances = getDistances(firstBytes, size);
  return distances.get(point(size, size)) ?? throw_();
};

export const part2 = (input: string, { size = 70 }: Options = {}) => {
  const bytes = parseBytes(input);
  for (let nBytes = bytes.length; nBytes > 0; nBytes--) {
    const subset = bytes.slice(0, nBytes);
    const distances = getDistances(subset, size);
    const distance = distances.get(point(size, size));
    if (distance != null) {
      const { x, y } = bytes.at(nBytes) ?? throw_();
      return `${String(x)},${String(y)}`;
    }
  }
  throw new Error("No solution found");
};

await run(import.meta, { part1, part2 });
