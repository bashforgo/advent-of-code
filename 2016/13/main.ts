import { memoize } from "@std/cache";
import { aStar } from "@utilities/aStar.ts";
import { countSetBits } from "@utilities/countSetBits.ts";
import { dijkstras } from "@utilities/dijkstras.ts";
import { getAdjacentPoints } from "@utilities/grid/getAdjacentPoints.ts";
import { getManhattanDistance } from "@utilities/grid/getManhattanDistance.ts";
import { Point, point } from "@utilities/grid/Point.ts";
import { run } from "@utilities/solution.ts";

const makeIsWall = (designersFavoriteNumber: number) =>
  memoize((x: number, y: number) => {
    const sum = x * x + 3 * x + 2 * x * y + y + y * y + designersFavoriteNumber;
    return countSetBits(sum) % 2 === 1;
  });

interface Options {
  goal?: Point;
}

export const part1 = (
  input: string,
  { goal = point(31, 39) }: Options = {},
) => {
  const isWall = makeIsWall(Number(input.trim()));

  const path = aStar(
    point(1, 1),
    (point) =>
      getAdjacentPoints(point)
        .filter(({ x, y }) => x >= 0 && y >= 0)
        .filter(({ x, y }) => !isWall(x, y)),
    () => 1,
    (point) => getManhattanDistance(point, goal) === 0,
    (p) => getManhattanDistance(p, goal),
  );

  return path.length - 1;
};

export const part2 = (input: string) => {
  const isWall = makeIsWall(Number(input.trim()));
  const steps = Symbol("steps");
  interface State {
    position: Point;
    [steps]: number;
  }

  const { distances } = dijkstras<State>(
    { position: point(1, 1), [steps]: 0 },
    (state) => {
      if (state[steps] >= 50) return [];

      return getAdjacentPoints(state.position)
        .filter(({ x, y }) => x >= 0 && y >= 0)
        .filter(({ x, y }) => !isWall(x, y))
        .map((position) => ({ position, [steps]: state[steps] + 1 }));
    },
    () => 1,
  );

  return distances.size;
};

await run(import.meta, { part1, part2 });
