import { maxBy } from "@std/collections";
import { getPoint } from "@utilities/grid/getPoint.ts";
import { Grid } from "@utilities/grid/Grid.ts";
import { gridEntries } from "@utilities/grid/gridEntries.ts";
import { makeGrid } from "@utilities/grid/makeGrid.ts";
import { mapGrid } from "@utilities/grid/mapGrid.ts";
import { Point, point } from "@utilities/grid/Point.ts";
import { Rectangle } from "@utilities/grid/Rectangle.ts";
import { range } from "@utilities/range.ts";
import { run } from "@utilities/solution.ts";
import { throw_ } from "@utilities/throw.ts";

const width = 300;
const height = 300;

export const computePowerLevel = (
  { x, y }: Point,
  serialNumber: number,
): number => {
  if (x === 0) return 0;
  if (y === 0) return 0;

  const rackId = x + 10;
  let powerLevel = rackId * y;
  powerLevel += serialNumber;
  powerLevel *= rackId;
  powerLevel = Math.floor((powerLevel % 1000) / 100);
  powerLevel -= 5;
  return powerLevel;
};

export const computeGrid = (serialNumber: number): Grid<number> => {
  return makeGrid(width + 1, height + 1, ({ x, y }) =>
    computePowerLevel(point(x, y), serialNumber),
  );
};

export const computeSummedAreaTable = (grid: Grid<number>): Grid<number> => {
  return mapGrid(
    grid,
    (value, { x, y }, partialSummedAreaTable) =>
      value +
      (getPoint(partialSummedAreaTable, point(x, y - 1)) ?? 0) +
      (getPoint(partialSummedAreaTable, point(x - 1, y)) ?? 0) -
      (getPoint(partialSummedAreaTable, point(x - 1, y - 1)) ?? 0),
  );
};

export const computeSum = (
  summedAreaTable: Grid<number>,
  { x, y, width, height }: Rectangle,
) => {
  const x0 = x - 1;
  const y0 = y - 1;
  const x1 = x + width - 1;
  const y1 = y + height - 1;
  const A = getPoint(summedAreaTable, point(x0, y0)) ?? 0;
  const B = getPoint(summedAreaTable, point(x1, y0)) ?? 0;
  const C = getPoint(summedAreaTable, point(x0, y1)) ?? 0;
  const D = getPoint(summedAreaTable, point(x1, y1)) ?? 0;
  return D + A - B - C;
};

export const computeMaxSquare = (
  grid: Grid<number>,
  summedAreaTable: Grid<number>,
  size = 3,
) => {
  return (
    maxBy(
      gridEntries(grid)
        .filter(([{ x, y }]) => x + size <= width && y + size <= height)
        .map(([point]) => ({
          point,
          power: computeSum(summedAreaTable, {
            ...point,
            width: size,
            height: size,
          }),
        })),
      ({ power }) => power,
    ) ?? throw_()
  );
};

export const part1 = (input: string) => {
  const serialNumber = Number(input);
  const grid = computeGrid(serialNumber);
  const summedAreaTable = computeSummedAreaTable(grid);
  const { point } = computeMaxSquare(grid, summedAreaTable);
  return `${String(point.x)},${String(point.y)}`;
};

export const computeMaxSquareOfAnySize = (
  grid: Grid<number>,
  summedAreaTable: Grid<number>,
) => {
  return (
    maxBy(
      range(1, 300).map((size) => ({
        size,
        ...computeMaxSquare(grid, summedAreaTable, size),
      })),
      ({ power }) => power,
    ) ?? throw_()
  );
};

export const part2 = (input: string) => {
  const serialNumber = Number(input);
  const grid = computeGrid(serialNumber);
  const summedAreaTable = computeSummedAreaTable(grid);
  const maxSquare = computeMaxSquareOfAnySize(grid, summedAreaTable);
  return `${String(maxSquare.point.x)},${String(maxSquare.point.y)},${String(maxSquare.size)}`;
};

await run(import.meta, { part1, part2 });
