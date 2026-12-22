import { sumOf } from "@std/collections";
import { Direction, directions } from "@utilities/grid/Direction.ts";
import { directionFromAdjacent } from "@utilities/grid/directionFromAdjacent.ts";
import { getAdjacentPoint } from "@utilities/grid/getAdjacentPoint.ts";
import { getAdjacentPointsInBounds } from "@utilities/grid/getAdjacentPoints.ts";
import { getPoint } from "@utilities/grid/getPoint.ts";
import { Grid } from "@utilities/grid/Grid.ts";
import { gridEntries } from "@utilities/grid/gridEntries.ts";
import { isInBounds } from "@utilities/grid/isInBounds.ts";
import { iteratePoints } from "@utilities/grid/iteratePoints.ts";
import { mapGrid } from "@utilities/grid/mapGrid.ts";
import { point, Point } from "@utilities/grid/Point.ts";
import { setPoint } from "@utilities/grid/setPoint.ts";
import { identity } from "@utilities/identity.ts";
import { ObjectMap } from "@utilities/ObjectMap.ts";
import { run } from "@utilities/solution.ts";
import { throw_ } from "@utilities/throw.ts";
import { toEnum } from "@utilities/toEnum.ts";

export enum Tile {
  Obstruction = "#",
  DamagedTrace = ".",
  NorthSouthTrace = "|",
  EastWestTrace = "-",
  SouthEastTrace = "F",
  SouthWestTrace = "7",
  NorthEastTrace = "L",
  NorthWestTrace = "J",
}

export type Board = Grid<Tile>;

export const parseInput = (input: string) => {
  const lines = input.trim().split("\n");
  const characters = lines.map((l) => l.split(""));
  const board = mapGrid(characters, (character) =>
    toEnum(Tile, character),
  ) satisfies Board;
  return { board };
};

export const inferTraces = (inputBoard: Board) => {
  const board = mapGrid(inputBoard, identity);

  const northWestPoint = point(0, 0);
  const width = board[0].length;
  const height = board.length;
  const southEastPoint = point(width - 1, height - 1);

  const candidates = ObjectMap.from(
    gridEntries(board)
      .filter(([, tile]) => tile === Tile.DamagedTrace)
      .map(([p]) => [p, new Set(directions)]),
  );

  const requirements = ObjectMap.from(
    gridEntries(board)
      .filter(([, tile]) => tile === Tile.DamagedTrace)
      .map(([p]) => [p, new Set<Direction>()]),
  );

  eliminateNorthEdge();
  eliminateEastEdge();
  eliminateSouthEdge();
  eliminateWestEdge();

  propagateExistingTraces();

  return board;

  function eliminate(point: Point, direction: Direction) {
    const candidatesForPoint = candidates.get(point);
    if (candidatesForPoint == null) return;

    candidatesForPoint.delete(direction);

    if (candidatesForPoint.size === 2) {
      const [a, b] = candidatesForPoint;
      const tile = toTile(a, b);
      setPoint(board, point, tile);

      candidates.delete(point);
      requirements.delete(point);

      propagate(point);
    }
  }

  function propagate(point: Point) {
    const tile = getPoint(board, point) ?? throw_();

    const north = getAdjacentPoint(point, Direction.North);
    const east = getAdjacentPoint(point, Direction.East);
    const south = getAdjacentPoint(point, Direction.South);
    const west = getAdjacentPoint(point, Direction.West);

    switch (tile) {
      case Tile.Obstruction: {
        for (const adjacent of getAdjacentPointsInBounds(board, point)) {
          const direction = directionFromAdjacent(adjacent, point) ?? throw_();
          eliminate(adjacent, direction);
        }

        break;
      }

      case Tile.NorthSouthTrace: {
        addRequirement(north, Direction.South);
        eliminate(east, Direction.West);
        addRequirement(south, Direction.North);
        eliminate(west, Direction.East);

        break;
      }

      case Tile.EastWestTrace: {
        eliminate(north, Direction.South);
        addRequirement(east, Direction.West);
        eliminate(south, Direction.North);
        addRequirement(west, Direction.East);

        break;
      }

      case Tile.SouthEastTrace: {
        eliminate(north, Direction.South);
        addRequirement(east, Direction.West);
        addRequirement(south, Direction.North);
        eliminate(west, Direction.East);

        break;
      }

      case Tile.SouthWestTrace: {
        eliminate(north, Direction.South);
        eliminate(east, Direction.West);
        addRequirement(south, Direction.North);
        addRequirement(west, Direction.East);

        break;
      }

      case Tile.NorthEastTrace: {
        addRequirement(north, Direction.South);
        addRequirement(east, Direction.West);
        eliminate(south, Direction.North);
        eliminate(west, Direction.East);

        break;
      }

      case Tile.NorthWestTrace: {
        addRequirement(north, Direction.South);
        eliminate(east, Direction.West);
        eliminate(south, Direction.North);
        addRequirement(west, Direction.East);

        break;
      }
    }
  }

  function addRequirement(point: Point, direction: Direction) {
    const requirementsForPoint = requirements.get(point);
    if (requirementsForPoint == null) return;

    requirementsForPoint.add(direction);

    if (requirementsForPoint.size === 2) {
      const [a, b] = requirementsForPoint;
      const tile = toTile(a, b);
      setPoint(board, point, tile);

      requirements.delete(point);
      candidates.delete(point);

      propagate(point);
    }
  }

  function toTile(a: Direction, b: Direction) {
    return inner(a, b) ?? inner(b, a) ?? throw_();

    function inner(a: Direction, b: Direction) {
      const { North, East, South, West } = Direction;

      switch (true) {
        case a === North && b === South:
          return Tile.NorthSouthTrace;
        case a === East && b === West:
          return Tile.EastWestTrace;
        case a === South && b === East:
          return Tile.SouthEastTrace;
        case a === South && b === West:
          return Tile.SouthWestTrace;
        case a === North && b === East:
          return Tile.NorthEastTrace;
        case a === North && b === West:
          return Tile.NorthWestTrace;
      }
    }
  }

  function eliminateNorthEdge() {
    for (const point of iteratePoints(northWestPoint, Direction.East)) {
      if (!isInBounds(board, point)) break;

      eliminate(point, Direction.North);
    }
  }

  function eliminateEastEdge() {
    for (const point of iteratePoints(southEastPoint, Direction.North)) {
      if (!isInBounds(board, point)) break;

      eliminate(point, Direction.East);
    }
  }

  function eliminateSouthEdge() {
    for (const point of iteratePoints(southEastPoint, Direction.West)) {
      if (!isInBounds(board, point)) break;

      eliminate(point, Direction.South);
    }
  }

  function eliminateWestEdge() {
    for (const point of iteratePoints(northWestPoint, Direction.South)) {
      if (!isInBounds(board, point)) break;

      eliminate(point, Direction.West);
    }
  }

  function propagateExistingTraces() {
    for (const [point] of gridEntries(board)) {
      propagate(point);
    }
  }
};

export const computePrintTime = (board: Board) => {
  return sumOf(gridEntries(board), ([point, tile]) => {
    const positionFactor = positionFactorOf(point);

    switch (tile) {
      case Tile.Obstruction: {
        return 0;
      }
      case Tile.DamagedTrace: {
        return 0;
      }
      case Tile.NorthSouthTrace: {
        return positionFactor * 2;
      }
      case Tile.EastWestTrace: {
        return positionFactor * 3;
      }
      case Tile.SouthEastTrace: {
        return positionFactor * 5;
      }
      case Tile.SouthWestTrace: {
        return positionFactor * 7;
      }
      case Tile.NorthEastTrace: {
        return positionFactor * 11;
      }
      case Tile.NorthWestTrace: {
        return positionFactor * 13;
      }
    }
  });
};

export function positionFactorOf({ x, y }: Point) {
  return 1 + y + 1000 * x;
}

export const part1 = (input: string) => {
  const { board } = parseInput(input);

  const inferredBoard = inferTraces(board);

  return computePrintTime(inferredBoard);
};

export const part2 = (input: string) => {
  const {} = parseInput(input);
  return 0x70d0;
};

await run(import.meta, { part1, part2 });
