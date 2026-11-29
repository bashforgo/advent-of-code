import { describe, expect, test } from "bun:test";
import { point } from "@utilities/grid/Point.ts";
import { Grid } from "@utilities/grid/Grid.ts";
import { getAnswersFor, getInputFor } from "@utilities/solution.ts";
import {
  computeGrid,
  computeMaxSquare,
  computeMaxSquareOfAnySize,
  computePowerLevel,
  computeSum,
  computeSummedAreaTable,
  part1,
  part2,
} from "./main.ts";

const { part1Answer, part2Answer } = await getAnswersFor<
  typeof import("./main.ts")
>(import.meta);

describe("computePowerLevel", () => {
  test("computePowerLevel(3;5, 8)", () => {
    expect(computePowerLevel(point(3, 5), 8)).toBe(4);
  });

  test("computePowerLevel(122;79, 57)", () => {
    expect(computePowerLevel(point(122, 79), 57)).toBe(-5);
  });

  test("computePowerLevel(217;196, 39)", () => {
    expect(computePowerLevel(point(217, 196), 39)).toBe(0);
  });

  test("computePowerLevel(101;153, 71)", () => {
    expect(computePowerLevel(point(101, 153), 71)).toBe(4);
  });
});

describe("computeSummedAreaTable", () => {
  test("computeSummedAreaTable(wikipedia example)", () => {
    const matrix: Grid<number> = [
      [3, 1, 4, 1, 5, 9],
      [2, 6, 5, 3, 5, 8],
      [9, 7, 9, 3, 2, 3],
      [8, 4, 6, 2, 6, 4],
      [3, 3, 8, 3, 2, 7],
      [9, 5, 0, 2, 8, 8],
    ];
    const summedAreaTable = computeSummedAreaTable(matrix);
    expect(summedAreaTable).toEqual([
      [3, 4, 8, 9, 14, 23],
      [5, 12, 21, 25, 35, 52],
      [14, 28, 46, 53, 65, 85],
      [22, 40, 64, 73, 91, 115],
      [25, 46, 78, 90, 110, 141],
      [34, 60, 92, 106, 134, 173],
    ]);
  });
});

describe("computeSum", () => {
  test("computeSum(#18, 3x3@33;45)", () => {
    const grid = computeGrid(18);
    const summedAreaTable = computeSummedAreaTable(grid);
    expect(
      computeSum(summedAreaTable, { x: 33, y: 45, width: 3, height: 3 }),
    ).toBe(29);
  });

  test("computeSum(#42, 3x3@21;61)", () => {
    const grid = computeGrid(42);
    const summedAreaTable = computeSummedAreaTable(grid);
    expect(
      computeSum(summedAreaTable, { x: 21, y: 61, width: 3, height: 3 }),
    ).toBe(30);
  });
});

describe("computeMaxSquare", () => {
  test("computeMaxSquare(#18)", () => {
    const grid = computeGrid(18);
    const summedAreaTable = computeSummedAreaTable(grid);
    const maxSquare = computeMaxSquare(grid, summedAreaTable);
    expect(maxSquare.point).toEqual(point(33, 45));
  });

  test("computeMaxSquare(#42)", () => {
    const grid = computeGrid(42);
    const summedAreaTable = computeSummedAreaTable(grid);
    const maxSquare = computeMaxSquare(grid, summedAreaTable);
    expect(maxSquare.point).toEqual(point(21, 61));
  });
});

describe("computeMaxSquareOfAnySize", () => {
  test(
    "computeMaxSquareOfAnySize(#18)",
    () => {
      const grid = computeGrid(18);
      const summedAreaTable = computeSummedAreaTable(grid);
      const maxSquare = computeMaxSquareOfAnySize(grid, summedAreaTable);
      expect(maxSquare).toEqual({
        point: point(90, 269),
        power: 113,
        size: 16,
      });
    },
    { timeout: 10000 },
  );

  test(
    "computeMaxSquareOfAnySize(#42)",
    () => {
      const grid = computeGrid(42);
      const summedAreaTable = computeSummedAreaTable(grid);
      const maxSquare = computeMaxSquareOfAnySize(grid, summedAreaTable);
      expect(maxSquare).toEqual({
        point: point(232, 251),
        power: 119,
        size: 12,
      });
    },
    { timeout: 10000 },
  );
});

describe("part1", () => {
  test("input", async () => {
    expect(part1(await getInputFor(import.meta))).toBe(part1Answer);
  });
});

describe("part2", () => {
  test(
    "input",
    async () => {
      expect(part2(await getInputFor(import.meta))).toBe(part2Answer);
    },
    { timeout: 10000 },
  );
});
