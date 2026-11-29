import { memoize } from "@std/cache";
import { minOf, slidingWindows, sumOf } from "@std/collections";
import { aStar } from "@utilities/aStar.ts";
import { findPosition } from "@utilities/grid/findPosition.ts";
import { getAdjacentPoints } from "@utilities/grid/getAdjacentPoints.ts";
import { getManhattanDistance } from "@utilities/grid/getManhattanDistance.ts";
import { getPoint } from "@utilities/grid/getPoint.ts";
import { Grid } from "@utilities/grid/Grid.ts";
import { gridEntries } from "@utilities/grid/gridEntries.ts";
import { isSamePoint } from "@utilities/grid/isSamePoint.ts";
import { mapGrid } from "@utilities/grid/mapGrid.ts";
import { Point } from "@utilities/grid/Point.ts";
import { ObjectSet } from "@utilities/ObjectSet.ts";
import { run } from "@utilities/solution.ts";
import { throw_ } from "@utilities/throw.ts";

enum Tile {
  Wall = "#",
  Passage = " ",
}

const parseInput = (input: string) => {
  const lines = input.trim().split("\n");

  const rawGrid: Grid<string> = lines.map((line) => line.split(""));

  const grid: Grid<Tile> = mapGrid(rawGrid, (char) =>
    char === "#" ? Tile.Wall : Tile.Passage,
  );

  const startPosition =
    findPosition(rawGrid, (char) => char === "0") ?? throw_();
  const exposedWirePositions = ObjectSet.from(
    gridEntries(rawGrid)
      .filter(([, char]) => /[1-9]/.test(char))
      .map(([point]) => point),
  );

  return { grid, startPosition, exposedWirePositions };
};

const createGetShortestPath = (grid: Grid<Tile>) =>
  memoize(
    (a: Point, b: Point) => {
      const path = aStar(
        a,
        function* (position) {
          for (const adjacent of getAdjacentPoints(position)) {
            const tile = getPoint(grid, adjacent);
            if (tile === Tile.Wall) continue;

            yield adjacent;
          }
        },
        () => 1,
        (position) => isSamePoint(position, b),
        (position) => getManhattanDistance(position, b),
      );

      return path.length - 1;
    },
    {
      getKey: (a, b) =>
        `${String(a.x)},${String(a.y)},${String(b.x)},${String(b.y)}`,
    },
  );

export const part1 = (input: string) => {
  const { grid, startPosition, exposedWirePositions } = parseInput(input);
  const getShortestPath = createGetShortestPath(grid);

  interface State {
    position: Point;
    unvisitedExposedWirePositions: ObjectSet<Point>;
  }

  const path = aStar<State>(
    {
      position: startPosition,
      unvisitedExposedWirePositions: ObjectSet.from(exposedWirePositions),
    },
    function* (state) {
      for (const exposedWirePosition of state.unvisitedExposedWirePositions) {
        yield {
          position: exposedWirePosition,
          unvisitedExposedWirePositions:
            state.unvisitedExposedWirePositions.without(exposedWirePosition),
        };
      }
    },
    (a, b) => getShortestPath(a.position, b.position),
    (state) => state.unvisitedExposedWirePositions.isEmpty(),
    (state) =>
      minOf(
        state.unvisitedExposedWirePositions,
        (unvisitedExposedWirePosition) =>
          getManhattanDistance(state.position, unvisitedExposedWirePosition),
      ) ?? 0,
  );

  return sumOf(slidingWindows(path, 2), ([a, b]) =>
    getShortestPath(a.position, b.position),
  );
};

export const part2 = (input: string) => {
  const { grid, startPosition, exposedWirePositions } = parseInput(input);
  const getShortestPath = createGetShortestPath(grid);

  interface State {
    position: Point;
    unvisitedExposedWirePositions: ObjectSet<Point>;
  }

  const path = aStar<State>(
    {
      position: startPosition,
      unvisitedExposedWirePositions: ObjectSet.from(exposedWirePositions),
    },
    function* (state) {
      for (const exposedWirePosition of state.unvisitedExposedWirePositions) {
        yield {
          position: exposedWirePosition,
          unvisitedExposedWirePositions:
            state.unvisitedExposedWirePositions.without(exposedWirePosition),
        };
      }
      if (state.unvisitedExposedWirePositions.isEmpty()) {
        yield {
          position: startPosition,
          unvisitedExposedWirePositions: state.unvisitedExposedWirePositions,
        };
      }
    },
    (a, b) => getShortestPath(a.position, b.position),
    (state) =>
      state.unvisitedExposedWirePositions.isEmpty() &&
      isSamePoint(state.position, startPosition),
    (state) =>
      minOf(
        state.unvisitedExposedWirePositions,
        (unvisitedExposedWirePosition) =>
          getManhattanDistance(state.position, unvisitedExposedWirePosition),
      ) ?? 0 + getManhattanDistance(state.position, startPosition),
  );

  return sumOf(slidingWindows(path, 2), ([a, b]) =>
    getShortestPath(a.position, b.position),
  );
};

await run(import.meta, { part1, part2 });
