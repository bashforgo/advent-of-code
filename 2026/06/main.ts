import { unreachable } from "@std/assert";
import { sumOf } from "@std/collections";
import { addPoints } from "@utilities/grid/addPoints.ts";
import { Direction } from "@utilities/grid/Direction.ts";
import { findPosition } from "@utilities/grid/findPosition.ts";
import { getAdjacentPoint } from "@utilities/grid/getAdjacentPoint.ts";
import { getPoint } from "@utilities/grid/getPoint.ts";
import { Grid } from "@utilities/grid/Grid.ts";
import { gridEntries } from "@utilities/grid/gridEntries.ts";
import { makeGrid } from "@utilities/grid/makeGrid.ts";
import { mapGrid } from "@utilities/grid/mapGrid.ts";
import { Point, point } from "@utilities/grid/Point.ts";
import { rotateClockwise } from "@utilities/grid/rotate.ts";
import { subtractPoints } from "@utilities/grid/subtractPoints.ts";
import { transpose } from "@utilities/grid/transpose.ts";
import { ObjectSet } from "@utilities/ObjectSet.ts";
import { range } from "@utilities/range.ts";
import { run } from "@utilities/solution.ts";
import { throw_ } from "@utilities/throw.ts";
import { deepEquals } from "bun";

export interface InputConnection {
  from: number;
  to: number[];
}

export const parseInput = (input: string) => {
  const lines = input.trim().split("\n");
  const connections = lines.map((line) => {
    const [from, to] = line.split("-");
    return {
      from: Number(from),
      to: to.split(",").map(Number),
    } satisfies InputConnection;
  });
  return { connections };
};

function* flattenConnections(connections: InputConnection[]) {
  for (const { from, to } of connections) {
    yield* to.map((to) => [from, to] as const);
    yield* to.map((to) => [to, from] as const);
  }
}

export const buildGrid = (inputConnections: InputConnection[]) => {
  type Connections = Map<number, number[]>;

  const connections = new Map(
    Map.groupBy(flattenConnections(inputConnections), ([from]) => from)
      .entries()
      .map(([from, pairs]) => [from, pairs.map(([, to]) => to)]),
  ) satisfies Connections;

  const cornerIds = new Set(
    connections
      .entries()
      .filter(([, to]) => to.length === 2)
      .map(([from]) => from),
  );
  const edgeIds = new Set(
    connections
      .entries()
      .filter(([, to]) => to.length === 3)
      .map(([from]) => from),
  );

  const numberOfConnections = sumOf(connections, ([_, to]) => to.length);
  const size = (1 + Math.sqrt(1 + numberOfConnections)) / 2;

  const cornerPoints = ObjectSet.from([
    point(0, 0),
    point(size - 1, 0),
    point(0, size - 1),
    point(size - 1, size - 1),
  ]);
  const usedConnections = new ObjectSet<[number, number]>();
  const takeConnection = (
    from: number,
    toPredicate: (id: number) => boolean,
  ) => {
    const connectionsFrom = connections.get(from) ?? throw_();

    const to =
      connectionsFrom
        .filter(toPredicate)
        .find((to) => !usedConnections.has([from, to])) ?? throw_();

    usedConnections.add([from, to]);
    usedConnections.add([to, from]);

    return to;
  };

  return mapGrid<number, number>(
    makeGrid(size, size, () => 0),
    (_, point, grid) => {
      const north = getPoint(grid, getAdjacentPoint(point, Direction.North));
      const west = getPoint(grid, getAdjacentPoint(point, Direction.West));

      const idFilter = (id: number) => {
        const { x, y } = point;
        switch (true) {
          case cornerPoints.has(point): {
            return cornerIds.has(id);
          }
          case x === 0 || y === 0 || x === size - 1 || y === size - 1: {
            return edgeIds.has(id);
          }
          default: {
            return true;
          }
        }
      };

      switch (true) {
        case north == null && west == null: {
          const [northWestCorner] = cornerIds;
          return northWestCorner;
        }

        case north == null && west != null: {
          return takeConnection(west, idFilter);
        }

        case north != null && west == null: {
          return takeConnection(north, idFilter);
        }

        case north != null && west != null: {
          const northConnections = new Set(connections.get(north));
          const westConnections = new Set(connections.get(west));
          const intersectingConnections =
            northConnections.intersection(westConnections);
          const northConnection = takeConnection(
            north,
            (id) => idFilter(id) && intersectingConnections.has(id),
          );
          const westConnection = takeConnection(
            west,
            (id) => idFilter(id) && intersectingConnections.has(id),
          );

          if (northConnection !== westConnection) {
            throw new Error(
              `Inconsistent connections: northConnection=${String(northConnection)}, westConnection=${String(westConnection)}`,
            );
          }

          return northConnection;
        }

        default: {
          unreachable();
        }
      }
    },
  );
};

export const part1 = (input: string) => {
  const { connections } = parseInput(input);

  const grid = buildGrid(connections);
  const size = grid.length;
  const center = Math.floor(size / 2);

  return getPoint(grid, point(center, center)) ?? throw_();
};

function* rotations<T>(grid: Grid<T>) {
  yield grid;
  yield* inner();
  grid = rotateClockwise(grid);
  grid = transpose(grid);
  yield grid;
  yield* inner();

  function* inner() {
    for (const _ of range(1, 3)) {
      grid = rotateClockwise(grid);
      yield grid;
    }
  }
}

const vectors = ([p1, p2, p3]: ConstraintPoints) => [
  subtractPoints(p1, p2),
  subtractPoints(p1, p3),
  subtractPoints(p2, p3),
];

const findConstraintPoints = (grid: Grid<number>) => {
  return [
    findPosition(grid, (v) => v === 1) ?? throw_(),
    findPosition(grid, (v) => v === 2) ?? throw_(),
    findPosition(grid, (v) => v === 3) ?? throw_(),
  ] satisfies ConstraintPoints;
};

type ConstraintPoints = [p1: Point, p2: Point, p3: Point];

interface Part2Options {
  constraints: ConstraintPoints;
  targetId: number;
}

export const part2 = (
  input: string,
  { constraints, targetId }: Part2Options = {
    constraints: [point(47, 30), point(29, 59), point(56, 35)],
    targetId: 2026,
  },
) => {
  const { connections } = parseInput(input);

  const constraintVectors = vectors(constraints);

  let grid = buildGrid(connections);
  let constraintPoints: ConstraintPoints | null = null;

  for (grid of rotations(grid)) {
    constraintPoints = findConstraintPoints(grid);
    const gridVectors = vectors(constraintPoints);
    if (deepEquals(gridVectors, constraintVectors)) break;
  }

  const translationVector = (([c1], [g1]) => {
    return subtractPoints(c1, g1);
  })(constraints, constraintPoints ?? throw_());

  const [targetPoint] =
    gridEntries(grid).find(([, id]) => id === targetId) ?? throw_();

  const { x, y } = addPoints(targetPoint, translationVector);
  return `${String(x)},${String(y)}`;
};

await run(import.meta, { part1, part2 });
