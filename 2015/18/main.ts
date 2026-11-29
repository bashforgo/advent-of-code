import { get8DirectionalAdjacentPoints } from "@utilities/grid/getAdjacentPoints.ts";
import { getPoint } from "@utilities/grid/getPoint.ts";
import { Grid } from "@utilities/grid/Grid.ts";
import { Point, point } from "@utilities/grid/Point.ts";
import { identity } from "@utilities/identity.ts";
import { run } from "@utilities/solution.ts";
import { throw_ } from "@utilities/throw.ts";

const parseLights = (input: string): Grid<boolean> =>
  input
    .trim()
    .split("\n")
    .map((line) => line.split("").map((c) => c === "#"));

const getNeighborStates = (lights: Grid<boolean>, p: Point) => {
  return get8DirectionalAdjacentPoints(p)
    .map((p) => getPoint(lights, p))
    .toArray();
};

const step = (lights: Grid<boolean>) => {
  return lights.map((row, y) =>
    row.map((light, x) => {
      const neighborStates = getNeighborStates(lights, point(x, y));
      const numberOfNeighborsOn = neighborStates.filter(identity).length;

      if (light) {
        const shouldStayOn =
          numberOfNeighborsOn === 2 || numberOfNeighborsOn === 3;
        return shouldStayOn;
      } else {
        const shouldTurnOn = numberOfNeighborsOn === 3;
        return shouldTurnOn;
      }
    }),
  );
};

// eslint-disable-next-line @typescript-eslint/no-unused-vars -- kept for debugging
const printLights = (lights: Grid<boolean>) => {
  console.log(
    lights.map((row) => row.map((l) => (l ? "#" : ".")).join("")).join("\n"),
  );
};

interface Options {
  numberOfSteps?: number;
}

export const part1 = (input: string, { numberOfSteps = 100 }: Options = {}) => {
  let currentLights = parseLights(input);
  for (let i = 0; i < numberOfSteps; i++) {
    currentLights = step(currentLights);
  }
  return currentLights.flat().filter((l) => l).length;
};

const turnOnCorners = (lights: Grid<boolean>) => {
  return lights
    .with(0, (lights.at(0) ?? throw_()).with(0, true).with(-1, true))
    .with(-1, (lights.at(-1) ?? throw_()).with(0, true).with(-1, true));
};

export const part2 = (input: string, { numberOfSteps = 100 }: Options = {}) => {
  let currentLights = turnOnCorners(parseLights(input));
  for (let i = 0; i < numberOfSteps; i++) {
    currentLights = turnOnCorners(step(currentLights));
  }
  return currentLights.flat().filter((l) => l).length;
};

await run(import.meta, { part1, part2 });
