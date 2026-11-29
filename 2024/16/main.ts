import { minBy } from "@std/collections";
import { dijkstras, GetWeight } from "@utilities/dijkstras.ts";
import {
  Direction,
  perpendicularDirections,
} from "@utilities/grid/Direction.ts";
import { getAdjacentPoint } from "@utilities/grid/getAdjacentPoint.ts";
import { getManhattanDistance } from "@utilities/grid/getManhattanDistance.ts";
import { getPoint } from "@utilities/grid/getPoint.ts";
import { Grid } from "@utilities/grid/Grid.ts";
import { isSamePoint } from "@utilities/grid/isSamePoint.ts";
import { Point, point } from "@utilities/grid/Point.ts";
import { printBraille } from "@utilities/grid/printBraille.ts";
import { ObjectMap } from "@utilities/ObjectMap.ts";
import { ObjectSet } from "@utilities/ObjectSet.ts";
import { run } from "@utilities/solution.ts";
import { throw_ } from "@utilities/throw.ts";

enum Tile {
  Wall = "#",
  Empty = ".",
}

const parseMap = (input: string) => {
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

  return { map, start, end };
};

// eslint-disable-next-line @typescript-eslint/no-unused-vars -- kept for debugging
const printMap = (map: Grid<Tile>) => {
  printBraille(map, (tile) => tile === Tile.Wall);
};

interface State {
  readonly point: Point;
  readonly direction: Direction;
}

const buildMaze = (map: Grid<Tile>, start: Point) => {
  const maze = new ObjectMap<State, ObjectSet<State>>();
  const open = ObjectSet.from<State>([
    {
      point: start,
      direction: Direction.East,
    },
  ]);

  while (open.size > 0) {
    const [previousState] = Array.from(Iterator.from(open).take(1));
    open.delete(previousState);
    maze.set(previousState, new ObjectSet<State>());

    let currentLocation = previousState.point;
    const currentDirection = previousState.direction;

    while (true) {
      const turns = perpendicularDirections[currentDirection].filter((turn) => {
        const nextLocation = getAdjacentPoint(currentLocation, turn);
        const nextTile = getPoint(map, nextLocation);
        return nextTile === Tile.Empty;
      });
      for (const turn of turns) {
        const state = { point: currentLocation, direction: turn };
        if (maze.has(state)) continue;
        (maze.get(previousState) ?? throw_()).add(state);
        open.add(state);
      }

      const nextLocation = getAdjacentPoint(currentLocation, currentDirection);
      const nextTile = getPoint(map, nextLocation);

      if (nextTile === Tile.Wall) {
        const state = { point: currentLocation, direction: currentDirection };
        if (!isSamePoint(currentLocation, previousState.point)) {
          (maze.get(previousState) ?? throw_()).add(state);
        }
        if (!maze.has(state)) open.add(state);
        break;
      }

      currentLocation = nextLocation;
    }
  }

  return maze;
};

const getWeight: GetWeight<State> = (a, b) =>
  (a.direction === b.direction ? 0 : 1000) +
  getManhattanDistance(a.point, b.point);

const findShortestPaths = (input: string) => {
  const { map, start, end } = parseMap(input);
  const maze = buildMaze(map, start);

  const { distances, previous } = dijkstras<State>(
    { point: start, direction: Direction.East },
    (state) => Array.from(maze.get(state) ?? throw_()),
    getWeight,
  );

  const [endState, cost] =
    minBy(
      Iterator.from(distances).filter(([state]) =>
        isSamePoint(state.point, end),
      ),
      ([, distance]) => distance,
    ) ?? throw_("No path found");

  return { endState, cost, previous };
};

export const part1 = (input: string) => {
  return findShortestPaths(input).cost;
};

const reconstructPaths = function* (
  state: State,
  previous: ObjectMap<State, ObjectSet<State>>,
): Generator<State[]> {
  const previousStates = previous.get(state);

  // `dijkstras` maps the start state to an empty set
  if (previousStates == null || previousStates.size === 0) {
    yield [state];
    return;
  }

  for (const previousState of previousStates) {
    for (const path of reconstructPaths(previousState, previous)) {
      yield [...path, state];
    }
  }
};

const pathToPoints = function* ([first, ...path]: State[]) {
  let currentLocation = first.point;
  let currentDirection = first.direction;

  yield currentLocation;

  for (const targetState of path) {
    while (!isSamePoint(currentLocation, targetState.point)) {
      currentLocation = getAdjacentPoint(currentLocation, currentDirection);
      yield currentLocation;
    }
    currentDirection = targetState.direction;
  }
};

export const part2 = (input: string) => {
  const { endState, previous } = findShortestPaths(input);

  const paths = Array.from(reconstructPaths(endState, previous));

  const pointsOnAnyPath = ObjectSet.from(
    Iterator.from(paths).flatMap((ps) => pathToPoints(ps)),
  );
  return pointsOnAnyPath.size;
};

await run(import.meta, { part1, part2 });
