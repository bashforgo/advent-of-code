import { addPoints } from "@utilities/grid/addPoints.ts";
import { comparePoints } from "@utilities/grid/comparePoints.ts";
import { Direction } from "@utilities/grid/Direction.ts";
import { getManhattanDistance } from "@utilities/grid/getManhattanDistance.ts";
import { getPoint } from "@utilities/grid/getPoint.ts";
import { getPointsInDirectionInBounds } from "@utilities/grid/getPointsInDirection.ts";
import { Grid } from "@utilities/grid/Grid.ts";
import { gridEntries } from "@utilities/grid/gridEntries.ts";
import { isInBounds } from "@utilities/grid/isInBounds.ts";
import { mapGrid } from "@utilities/grid/mapGrid.ts";
import { moveBy } from "@utilities/grid/moveBy.ts";
import { Point, point } from "@utilities/grid/Point.ts";
import { subGridPoints } from "@utilities/grid/subGrid.ts";
import { subtractPoints } from "@utilities/grid/subtractPoints.ts";
import { ObjectSet } from "@utilities/ObjectSet.ts";
import { run } from "@utilities/solution.ts";
import { throw_ } from "@utilities/throw.ts";
import { toEnum } from "@utilities/toEnum.ts";

enum Tile {
  Tree = "#",
  Empty = ".",
}

type TileGrid = Grid<Tile>;

const parseInput = (input: string) => {
  const lines = input.trim().split("\n");
  const charGrid = lines.map((line) => line.split(""));
  const grid = mapGrid(charGrid, (char) =>
    toEnum(Tile, char),
  ) satisfies TileGrid;
  return { grid };
};

export const part1 = (input: string) => {
  const { grid } = parseInput(input);

  let numberOfSquares = 0;

  for (const [northWestPoint, northWestTile] of gridEntries(grid)) {
    if (northWestTile === Tile.Empty) continue;

    for (const northEastPoint of getPointsInDirectionInBounds(
      grid,
      northWestPoint,
      Direction.East,
    )) {
      const northEastTile = getPoint(grid, northEastPoint) ?? throw_();
      if (northEastTile === Tile.Empty) continue;

      const distance = getManhattanDistance(northWestPoint, northEastPoint);
      const southWestPoint = moveBy(northWestPoint, distance, Direction.South);
      if (!isInBounds(grid, southWestPoint)) continue;
      const southWestTile = getPoint(grid, southWestPoint) ?? throw_();
      if (southWestTile === Tile.Empty) continue;

      const southEastPoint = moveBy(northEastPoint, distance, Direction.South);
      if (!isInBounds(grid, southEastPoint)) continue;
      const southEastTile = getPoint(grid, southEastPoint) ?? throw_();
      if (southEastTile === Tile.Empty) continue;

      numberOfSquares++;
    }
  }

  return numberOfSquares;
};

export const part2 = (input: string) => {
  const { grid } = parseInput(input);
  const width = grid[0].length;
  const height = grid.length;

  type Square = [a: Point, b: Point, c: Point, d: Point];
  const squares = new ObjectSet<Square>();
  const add = (a: Point, b: Point, c: Point, d: Point) => {
    squares.add([a, b, c, d].sort(comparePoints) as Square);
  };

  for (const [firstPoint, firstTile] of gridEntries(grid)) {
    if (firstTile === Tile.Empty) continue;

    for (const secondPoint of subGridPoints({
      ...firstPoint,
      width: width - firstPoint.x,
      height: height - firstPoint.y,
    })) {
      const vector = subtractPoints(secondPoint, firstPoint);
      if (vector.x === 0 && vector.y === 0) continue;

      const secondTile = getPoint(grid, secondPoint) ?? throw_();
      if (secondTile === Tile.Empty) continue;

      const vectorToThirdPoint = point(vector.y, -vector.x);
      const thirdPoint = addPoints(secondPoint, vectorToThirdPoint);
      if (!isInBounds(grid, thirdPoint)) continue;
      const thirdTile = getPoint(grid, thirdPoint) ?? throw_();
      if (thirdTile === Tile.Empty) continue;

      const vectorToFourthPoint = point(
        vectorToThirdPoint.y,
        -vectorToThirdPoint.x,
      );
      const fourthPoint = addPoints(thirdPoint, vectorToFourthPoint);
      if (!isInBounds(grid, fourthPoint)) continue;
      const fourthTile = getPoint(grid, fourthPoint) ?? throw_();
      if (fourthTile === Tile.Empty) continue;

      add(firstPoint, secondPoint, thirdPoint, fourthPoint);
    }
  }

  return squares.size;
};

await run(import.meta, { part1, part2 });
