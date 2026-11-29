import { unreachable } from "@std/assert";
import {
  Direction,
  getNextDirectionClockwise,
  getNextDirectionCounterClockwise,
} from "@utilities/grid/Direction.ts";
import { getAdjacentPoint } from "@utilities/grid/getAdjacentPoint.ts";
import { getPoint } from "@utilities/grid/getPoint.ts";
import { Grid } from "@utilities/grid/Grid.ts";
import { gridEntries } from "@utilities/grid/gridEntries.ts";
import { run } from "@utilities/solution.ts";

enum TileType {
  Empty = " ",
  Pipe = "#",
}

type Tile =
  { type: TileType.Empty } | { type: TileType.Pipe; waypoint?: string };

const parseGrid = (input: string): Grid<Tile> => {
  const lines = input.split("\n").filter(Boolean);
  return lines.map((line) =>
    line.split("").map((char) => {
      switch (char) {
        case " ":
          return { type: TileType.Empty };
        case "|":
        case "-":
        case "+":
          return { type: TileType.Pipe };
        default:
          return { type: TileType.Pipe, waypoint: char };
      }
    }),
  );
};

const emptyTile = () => ({ type: TileType.Empty });

const followPath = (grid: Grid<Tile>) => {
  const [startingPoint] =
    gridEntries(grid).find(([_, tile]) => tile.type === TileType.Pipe) ??
    unreachable();

  let position = startingPoint;
  let direction = Direction.South;
  let path = "";
  let numberOfSteps = 1;

  while (true) {
    const tile = getPoint(grid, position) ?? unreachable();
    path = "waypoint" in tile ? `${path}${String(tile.waypoint)}` : path;

    const nextPositionCandidate = getAdjacentPoint(position, direction);
    const nextTileCandidate =
      getPoint(grid, nextPositionCandidate) ?? emptyTile();

    if (nextTileCandidate.type === TileType.Empty) {
      const nextDirection = (() => {
        const leftTurn = getNextDirectionCounterClockwise(direction);
        const leftPosition = getAdjacentPoint(position, leftTurn);
        const leftTile = getPoint(grid, leftPosition) ?? unreachable();
        if (leftTile.type === TileType.Pipe) return leftTurn;

        const rightTurn = getNextDirectionClockwise(direction);
        const rightPosition = getAdjacentPoint(position, rightTurn);
        const rightTile = getPoint(grid, rightPosition) ?? unreachable();
        if (rightTile.type === TileType.Pipe) return rightTurn;

        return null;
      })();
      if (nextDirection === null) break;
      direction = nextDirection;
    }

    position = getAdjacentPoint(position, direction);
    numberOfSteps++;
  }

  return { path, numberOfSteps };
};

export const part1 = (input: string) => {
  const { path } = followPath(parseGrid(input));
  return path;
};

export const part2 = (input: string) => {
  const { numberOfSteps } = followPath(parseGrid(input));
  return numberOfSteps;
};

await run(import.meta, { part1, part2 });
