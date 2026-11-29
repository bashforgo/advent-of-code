import { unreachable } from "@std/assert";
import { maxOf, slidingWindows } from "@std/collections";
import { Point, point } from "@utilities/grid/Point.ts";
import { pickN } from "@utilities/pickN.ts";
import { run } from "@utilities/solution.ts";
import { throw_ } from "@utilities/throw.ts";

interface Rectangle {
  readonly a: Point;
  readonly b: Point;
  readonly area: number;
}

type Edge = [Point, Point];

const parseRedTilePoints = (input: string) => {
  const lines = input.trim().split("\n");

  return lines.map((line) => {
    const [x, y] = line.split(",").map(Number);
    return point(x, y);
  });
};

const rectangles = (redTilePoints: Point[]) =>
  pickN(redTilePoints, 2).map(([a, b]): Rectangle => {
    const area = (Math.abs(b.x - a.x) + 1) * (Math.abs(b.y - a.y) + 1);
    return { a, b, area };
  });

export const part1 = (input: string) => {
  const redTilePoints = parseRedTilePoints(input);
  return maxOf(rectangles(redTilePoints), (area) => area.area) ?? throw_();
};

const doesEdgeIntersectRectangle = ([p, q]: Edge, a: Point, b: Point) => {
  const minX = Math.min(a.x, b.x);
  const maxX = Math.max(a.x, b.x);
  const minY = Math.min(a.y, b.y);
  const maxY = Math.max(a.y, b.y);

  if (p.x === q.x) {
    if (p.x <= minX) return false;
    if (p.x >= maxX) return false;
    if (Math.max(p.y, q.y) <= minY) return false;
    if (Math.min(p.y, q.y) >= maxY) return false;
    return true;
  }

  if (p.y === q.y) {
    if (p.y <= minY) return false;
    if (p.y >= maxY) return false;
    if (Math.max(p.x, q.x) <= minX) return false;
    if (Math.min(p.x, q.x) >= maxX) return false;
    return true;
  }

  unreachable();
};

export const part2 = (input: string) => {
  const redTilePoints = parseRedTilePoints(input);
  const edges = slidingWindows(
    (function* () {
      yield* redTilePoints;
      yield redTilePoints[0];
    })(),
    2,
  ) as Edge[];

  return (
    maxOf(
      rectangles(redTilePoints).filter(({ a, b }) =>
        edges.every((edge) => !doesEdgeIntersectRectangle(edge, a, b)),
      ),
      (area) => area.area,
    ) ?? throw_()
  );
};

await run(import.meta, { part1, part2 });
