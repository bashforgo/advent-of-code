import { sumOf } from "@std/collections";
import { Direction } from "@utilities/grid/Direction.ts";
import { Grid } from "@utilities/grid/Grid.ts";
import { Point, point } from "@utilities/grid/Point.ts";
import { getAdjacentPoint } from "@utilities/grid/getAdjacentPoint.ts";
import { getPoint } from "@utilities/grid/getPoint.ts";
import { isInBounds } from "@utilities/grid/isInBounds.ts";
import { run } from "@utilities/solution.ts";
import { throw_ } from "@utilities/throw.ts";

const parseMap = (input: string) => {
  const lines = input.trim().split("\n");
  const map: Grid<number> = lines.map((line) => line.split("").map(Number));
  const points = map.flatMap((row, y) => row.map((_, x) => point(x, y)));
  return { map, points };
};

function* adjacentPoints(map: Grid<number>, point: Point) {
  const north = getAdjacentPoint(point, Direction.North);
  if (isInBounds(map, north)) yield north;
  const east = getAdjacentPoint(point, Direction.East);
  if (isInBounds(map, east)) yield east;
  const south = getAdjacentPoint(point, Direction.South);
  if (isInBounds(map, south)) yield south;
  const west = getAdjacentPoint(point, Direction.West);
  if (isInBounds(map, west)) yield west;
}

const isTrailhead = (map: Grid<number>, point: Point) => {
  const height = getPoint(map, point);
  return height === 0;
};

const reachablePeaks = (map: Grid<number>, point: Point) => {
  const height = getPoint(map, point) ?? throw_();

  function* inner(point: Point, nextHeight: number): Generator<Point> {
    for (const adjacent of adjacentPoints(map, point)) {
      const adjacentHeight = getPoint(map, adjacent);
      if (adjacentHeight === 9 && 9 === nextHeight) yield adjacent;
      if (adjacentHeight === nextHeight) yield* inner(adjacent, nextHeight + 1);
    }
  }

  const set = new Set<string>();
  const result: Point[] = [];
  for (const peak of inner(point, height + 1)) {
    const key = `${String(peak.x)},${String(peak.y)}`;
    if (!set.has(key)) {
      set.add(key);
      result.push(peak);
    }
  }

  return result;
};

export const part1 = (input: string) => {
  const { map, points } = parseMap(input);
  const trailheads = points.filter((p) => isTrailhead(map, p));
  return sumOf(trailheads, (p) => reachablePeaks(map, p).length);
};

function* trails(map: Grid<number>, point: Point): Generator<Point[]> {
  const height = getPoint(map, point) ?? throw_();

  if (height === 9) {
    yield [point];
    return;
  }

  for (const adjacent of adjacentPoints(map, point)) {
    const adjacentHeight = getPoint(map, adjacent);
    if (adjacentHeight !== height + 1) continue;

    for (const trail of trails(map, adjacent)) {
      yield [...trail, point];
    }
  }
}

export const part2 = (input: string) => {
  const { map, points } = parseMap(input);
  const trailheads = points.filter((p) => isTrailhead(map, p));
  return sumOf(trailheads, (p) => Array.from(trails(map, p)).length);
};

await run(import.meta, { part1, part2 });
