import { Grid } from "@utilities/grid/Grid.ts";
import { range } from "@utilities/range.ts";
import { run } from "@utilities/solution.ts";
import { toEnum } from "@utilities/toEnum.ts";

enum Tile {
  Safe = ".",
  Trap = "^",
}

const isTrap = (left: Tile, center: Tile, right: Tile) => {
  const { Safe, Trap } = Tile;
  if (left === Trap && center === Trap && right === Safe) return true;
  if (left === Safe && center === Trap && right === Trap) return true;
  if (left === Trap && center === Safe && right === Safe) return true;
  if (left === Safe && center === Safe && right === Trap) return true;
  return false;
};

const computeGrid = (initialRow: string, desiredNumberOfRows: number) => {
  const grid: Grid<Tile> = [
    initialRow.split("").map((tile) => toEnum(Tile, tile)),
  ];

  for (const rowIndex of range(1, desiredNumberOfRows - 1)) {
    const previousRow = grid[rowIndex - 1];
    const currentRow = previousRow
      .entries()
      .map(([columnIndex, tile]) => {
        const left = previousRow[columnIndex - 1] ?? Tile.Safe;
        const center = tile;
        const right = previousRow[columnIndex + 1] ?? Tile.Safe;
        return isTrap(left, center, right) ? Tile.Trap : Tile.Safe;
      })
      .toArray();
    grid.push(currentRow);
  }

  return grid;
};

interface Options {
  numberOfRows?: number;
}

export const part1 = (input: string, { numberOfRows = 40 }: Options = {}) => {
  const grid = computeGrid(input.trim(), numberOfRows);
  return grid.flat().filter((tile) => tile === Tile.Safe).length;
};

export const part2 = (
  input: string,
  { numberOfRows = 400_000 }: Options = {},
) => {
  const grid = computeGrid(input.trim(), numberOfRows);
  return grid.flat().filter((tile) => tile === Tile.Safe).length;
};

await run(import.meta, { part1, part2 });
