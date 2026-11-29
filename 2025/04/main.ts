import { sumOf } from "@std/collections";
import { get8DirectionalAdjacentPointsInBounds } from "@utilities/grid/getAdjacentPoints.ts";
import { getPoint } from "@utilities/grid/getPoint.ts";
import { Grid } from "@utilities/grid/Grid.ts";
import { gridEntries } from "@utilities/grid/gridEntries.ts";
import { mapGrid } from "@utilities/grid/mapGrid.ts";
import { setPoint } from "@utilities/grid/setPoint.ts";
import { identity } from "@utilities/identity.ts";
import { run } from "@utilities/solution.ts";
import { throw_ } from "@utilities/throw.ts";
import { toEnum } from "@utilities/toEnum.ts";

enum Cell {
  Empty = ".",
  RollOfPaper = "@",
}

const parseMap = (input: string): Grid<Cell> =>
  input
    .trim()
    .split("\n")
    .map((line) => line.split("").map((cell) => toEnum(Cell, cell)));

const iterateAccessibleRollsOfPaper = (map: Grid<Cell>) => {
  return gridEntries(map)
    .filter(([, cell]) => cell === Cell.RollOfPaper)
    .filter(([p]) => {
      const isAccessible =
        get8DirectionalAdjacentPointsInBounds(map, p)
          .map((adjacent) => getPoint(map, adjacent) ?? throw_())
          .filter((adjacentCell) => adjacentCell === Cell.RollOfPaper)
          .toArray().length < 4;
      return isAccessible;
    });
};

export const part1 = (input: string) => {
  const inputMap = parseMap(input);
  return sumOf(iterateAccessibleRollsOfPaper(inputMap), () => 1);
};

export const part2 = (input: string) => {
  const inputMap = parseMap(input);
  const map = mapGrid(inputMap, identity);

  let numberOfRemovedRollsOfPaper = 0;
  while (true) {
    const accessibleRollsOfPaper = iterateAccessibleRollsOfPaper(map).toArray();

    if (accessibleRollsOfPaper.length === 0) break;

    for (const [point] of accessibleRollsOfPaper) {
      setPoint(map, point, Cell.Empty);
    }

    numberOfRemovedRollsOfPaper += accessibleRollsOfPaper.length;
  }

  return numberOfRemovedRollsOfPaper;
};

await run(import.meta, { part1, part2 });
