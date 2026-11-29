import { sumOf } from "@std/collections";
import { dijkstras, getPath } from "@utilities/dijkstras.ts";
import { getAdjacentPointsInBounds } from "@utilities/grid/getAdjacentPoints.ts";
import { getManhattanDistance } from "@utilities/grid/getManhattanDistance.ts";
import { getPoint } from "@utilities/grid/getPoint.ts";
import { Grid } from "@utilities/grid/Grid.ts";
import { Point, point } from "@utilities/grid/Point.ts";
import { run } from "@utilities/solution.ts";

enum Tile {
  Wall = "#",
  Empty = ".",
}

interface Options {
  minTimeSaving?: number;
}

const getNoCheatPath = (input: string) => {
  const lines = input.trim().split("\n");

  const map: Grid<Tile> = lines.map((line) =>
    line.split("").map((c) => {
      switch (c) {
        case "#":
          return Tile.Wall;
        default:
          return Tile.Empty;
      }
    }),
  );

  const start = (() => {
    const y = lines.findIndex((line) => line.includes("S"));
    return point(lines[y].indexOf("S"), y);
  })();
  const end = (() => {
    const y = lines.findIndex((line) => line.includes("E"));
    return point(lines[y].indexOf("E"), y);
  })();

  const noCheatResult = dijkstras(
    start,
    (point) =>
      getAdjacentPointsInBounds(map, point).filter(
        (point) => getPoint(map, point) === Tile.Empty,
      ),
    () => 1,
  );
  const noCheatPath = getPath(end, noCheatResult.previous);

  return noCheatPath;
};

function* cheatSavings(
  noCheatPath: Point[],
  minTimeSaving: number,
  maxCheatDistance: number,
) {
  const length = noCheatPath.length;
  for (let i = 0; i < length; i++) {
    for (let j = i + 1 + minTimeSaving; j < length; j++) {
      const [a, b] = [noCheatPath[i], noCheatPath[j]];

      const distance = getManhattanDistance(a, b);
      if (distance > maxCheatDistance) continue;

      const timeSaving = j - i - distance;
      if (timeSaving < minTimeSaving) continue;

      yield timeSaving;
    }
  }
}

export const part1 = (input: string, { minTimeSaving = 100 }: Options = {}) => {
  const noCheatPath = getNoCheatPath(input);
  return sumOf(cheatSavings(noCheatPath, minTimeSaving, 2), () => 1);
};

export const part2 = (input: string, { minTimeSaving = 100 }: Options = {}) => {
  const noCheatPath = getNoCheatPath(input);
  return sumOf(cheatSavings(noCheatPath, minTimeSaving, 20), () => 1);
};

await run(import.meta, { part1, part2 });
