import { Direction } from "./Direction.ts";
import { getAdjacentPoint } from "./getAdjacentPoint.ts";
import { Point } from "./Point.ts";

export function* iteratePoints(point: Point, direction: Direction) {
  for (;;) {
    yield point;
    point = getAdjacentPoint(point, direction);
  }
}
