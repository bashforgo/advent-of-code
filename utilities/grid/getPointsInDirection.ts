import { Direction } from "./Direction";
import { getAdjacentPoint } from "./getAdjacentPoint";
import { Grid } from "./Grid";
import { isInBounds } from "./isInBounds";
import { Point } from "./Point";

export function* getPointsInDirection(
  point: Point,
  direction: Direction,
): Generator<Point> {
  const adjacent = getAdjacentPoint(point, direction);
  yield adjacent;
  yield* getPointsInDirection(adjacent, direction);
}

export function* getPointsInDirectionInBounds(
  grid: Grid<unknown>,
  point: Point,
  direction: Direction,
): Generator<Point> {
  for (const nextPoint of getPointsInDirection(point, direction)) {
    if (isInBounds(grid, nextPoint)) {
      yield nextPoint;
    } else {
      break;
    }
  }
}
