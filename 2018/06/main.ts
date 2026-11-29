import { maxOf, minBy, minOf, sumOf } from "@std/collections";
import { getAdjacentPoints } from "@utilities/grid/getAdjacentPoints.ts";
import { getManhattanDistance } from "@utilities/grid/getManhattanDistance.ts";
import { isInBoundsOfRectangle } from "@utilities/grid/isInBounds.ts";
import { Point, point } from "@utilities/grid/Point.ts";
import { Rectangle } from "@utilities/grid/Rectangle.ts";
import { identity } from "@utilities/identity.ts";
import { ObjectMap } from "@utilities/ObjectMap.ts";
import { ObjectSet } from "@utilities/ObjectSet.ts";
import { run } from "@utilities/solution.ts";
import { throw_ } from "@utilities/throw.ts";

const parsePoints = (input: string) => {
  const points = ObjectSet.from(
    input
      .trim()
      .split("\n")
      .map((line): Point => {
        const [x, y] = line.split(", ").map(Number);
        return { x, y };
      }),
  );

  const minX = (minOf(points, (p) => p.x) ?? throw_()) - 1;
  const minY = (minOf(points, (p) => p.y) ?? throw_()) - 1;
  const maxX = (maxOf(points, (p) => p.x) ?? throw_()) + 1;
  const maxY = (maxOf(points, (p) => p.y) ?? throw_()) + 1;
  const width = maxX - minX + 1;
  const height = maxY - minY + 1;

  return { points, minX, minY, maxX, maxY, width, height };
};

const getClosestPoints = (points: ObjectSet<Point>, from: Point) => {
  const pointsByDistance = Map.groupBy(points, (to) =>
    getManhattanDistance(from, to),
  );
  const minDistance = minBy(pointsByDistance.keys(), identity) ?? throw_();
  return pointsByDistance.get(minDistance) ?? throw_();
};

const floodFill = (
  bounds: Rectangle,
  from: Point,
  predicate?: (point: Point) => boolean,
): ObjectSet<Point> => {
  const filled = new ObjectSet<Point>();

  const stack = [from];
  while (stack.length > 0) {
    const point = stack.pop() ?? throw_();

    const shouldFill = predicate?.(point) ?? true;
    if (!shouldFill) continue;

    if (filled.has(point)) continue;

    filled.add(point);

    stack.push(
      ...getAdjacentPoints(point).filter((p) =>
        isInBoundsOfRectangle(bounds, p),
      ),
    );
  }

  return filled;
};

export const part1 = (input: string) => {
  const { points, minX, minY, maxX, maxY, width, height } = parsePoints(input);

  const isPerimeter = (point: Point) =>
    point.x === minX ||
    point.x === maxX ||
    point.y === minY ||
    point.y === maxY;

  const bounds = { x: minX, y: minY, width, height };

  const floodFillPredicate = (from: Point) => (to: Point) => {
    const closest = getClosestPoints(points, to);
    if (closest.length !== 1) return false;

    const [closestPoint] = closest;
    return closestPoint === from;
  };
  const floodFillFrom = (from: Point) =>
    floodFill(bounds, from, floodFillPredicate(from));

  const areas = ObjectMap.from(
    points
      .values()
      .map((from) => [from, floodFillFrom(from)] as const)
      .filter(([, area]) => !area.values().some((p) => isPerimeter(p))),
  );

  return maxOf(areas.values(), (area) => area.size);
};

interface Options {
  maxDistance?: number;
}

export const part2 = (input: string, { maxDistance = 10000 }: Options = {}) => {
  const { points, minX, minY, maxX, maxY, width, height } = parsePoints(input);

  const bounds = { x: minX, y: minY, width, height };

  const floodFillPredicate = (to: Point) => {
    const distance = sumOf(points, (from) => getManhattanDistance(from, to));
    return distance < maxDistance;
  };

  const floodFillFrom = (from: Point) =>
    floodFill(bounds, from, floodFillPredicate);

  const center = point(
    Math.round((minX + maxX) / 2),
    Math.round((minY + maxY) / 2),
  );

  const area = floodFillFrom(center);

  return area.size;
};

await run(import.meta, { part1, part2 });
