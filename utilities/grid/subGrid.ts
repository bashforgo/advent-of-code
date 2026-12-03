import { getPoint } from "@utilities/grid/getPoint.ts";
import { Grid } from "@utilities/grid/Grid.ts";
import { makeGrid } from "@utilities/grid/makeGrid.ts";
import { Rectangle } from "@utilities/grid/Rectangle.ts";
import { throw_ } from "@utilities/throw.ts";
import { point, Point } from "./Point";

export const subGrid = <T>(
  grid: Grid<T>,
  { x, y, width, height }: Rectangle,
): Grid<T> => {
  return makeGrid(
    width,
    height,
    ({ x: dx, y: dy }) => getPoint(grid, { x: x + dx, y: y + dy }) ?? throw_(),
  );
};

export function* subGridPoints({
  x,
  y,
  width,
  height,
}: Rectangle): Generator<Point> {
  for (let dy = 0; dy < height; dy++) {
    for (let dx = 0; dx < width; dx++) {
      yield point(x + dx, y + dy);
    }
  }
}

export function* subGridValues<T>(
  grid: Grid<T>,
  { x, y, width, height }: Rectangle,
): Generator<T> {
  for (const point of subGridPoints({ x, y, width, height })) {
    yield getPoint(grid, point) ?? throw_();
  }
}
