import { ObjectSet } from "@utilities/ObjectSet.ts";
import { Direction } from "@utilities/grid/Direction.ts";
import { point } from "@utilities/grid/Point.ts";
import { getAdjacentPoint } from "@utilities/grid/getAdjacentPoint.ts";
import { run } from "@utilities/solution.ts";

const parseDirections = (input: string) =>
  input
    .trim()
    .split("")
    .map((char) => {
      switch (char) {
        case "^":
          return Direction.North;
        case ">":
          return Direction.East;
        case "v":
          return Direction.South;
        case "<":
          return Direction.West;
      }
      throw new Error();
    });

export const part1 = (input: string) => {
  const directions = parseDirections(input);
  let current = point(0, 0);
  const visited = ObjectSet.from([current]);

  for (const direction of directions) {
    current = getAdjacentPoint(current, direction);
    visited.add(current);
  }

  return visited.size;
};

export const part2 = (input: string) => {
  const directions = parseDirections(input);
  const current = [point(0, 0), point(0, 0)];
  const visited = ObjectSet.from(current);

  for (let i = 0; i < directions.length; i++) {
    current[i % 2] = getAdjacentPoint(current[i % 2], directions[i]);
    visited.add(current[i % 2]);
  }

  return visited.size;
};

await run(import.meta, { part1, part2 });
