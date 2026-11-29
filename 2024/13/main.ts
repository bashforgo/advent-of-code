import { sumOf } from "@std/collections";
import { addPoints } from "@utilities/grid/addPoints.ts";
import { Point, point } from "@utilities/grid/Point.ts";
import { identity } from "@utilities/identity.ts";
import { run } from "@utilities/solution.ts";
import { throw_ } from "@utilities/throw.ts";

const parseClawMachineConfigs = (input: string) => {
  const clawMachineConfigStrings = input.trim().split("\n\n");
  return clawMachineConfigStrings.map((configString) => {
    const [buttonA, buttonB, prize] = configString.split("\n");

    const [, ax, ay] = buttonA.match(/X\+(\d+), Y\+(\d+)/) ?? throw_();
    const [, bx, by] = buttonB.match(/X\+(\d+), Y\+(\d+)/) ?? throw_();
    const [, px, py] = prize.match(/X=(\d+), Y=(\d+)/) ?? throw_();

    return {
      buttonA: point(Number(ax), Number(ay)),
      buttonB: point(Number(bx), Number(by)),
      prize: point(Number(px), Number(py)),
    };
  });
};

/** Cramer's rule */
const solve = (A: Point, B: Point, P: Point) => {
  const det = A.x * B.y - B.x * A.y;
  const p = (P.x * B.y - B.x * P.y) / det;
  const q = (A.x * P.y - P.x * A.y) / det;
  return Number.isInteger(p) && Number.isInteger(q) ? 3 * p + q : NaN;
};

export const part1 = (input: string) => {
  const part1Result = parseClawMachineConfigs(input).map(
    ({ buttonA, buttonB, prize }) => solve(buttonA, buttonB, prize),
  );
  return sumOf(
    part1Result.filter((x) => !Number.isNaN(x)),
    identity,
  );
};

export const part2 = (input: string) => {
  const part2Result = parseClawMachineConfigs(input)
    .map(({ buttonA, buttonB, prize }) => ({
      buttonA,
      buttonB,
      prize: addPoints(point(10000000000000, 10000000000000), prize),
    }))
    .map(({ buttonA, buttonB, prize }) => solve(buttonA, buttonB, prize))
    .filter((x) => !Number.isNaN(x));
  return sumOf(part2Result, identity);
};

await run(import.meta, { part1, part2 });
