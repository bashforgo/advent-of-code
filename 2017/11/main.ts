import { maxOf } from "@std/collections";
import { run } from "@utilities/solution.ts";
import { toEnum } from "@utilities/toEnum.ts";

export enum Direction {
  North = "n",
  NorthEast = "ne",
  SouthEast = "se",
  South = "s",
  SouthWest = "sw",
  NorthWest = "nw",
}

const parsePath = (input: string) =>
  input
    .trim()
    .split(",")
    .map((direction) => toEnum(Direction, direction));

// https://www.redblobgames.com/grids/hexagons/

interface Cube {
  readonly q: number;
  readonly r: number;
  readonly s: number;
}
const cube = (q: number, r: number, s: number): Cube => ({ q, r, s });
const add = (a: Cube, b: Cube) => cube(a.q + b.q, a.r + b.r, a.s + b.s);
const subtract = (a: Cube, b: Cube) => cube(a.q - b.q, a.r - b.r, a.s - b.s);

const getDelta = (direction: Direction) => {
  switch (direction) {
    case Direction.North:
      return cube(0, -1, 1);
    case Direction.NorthEast:
      return cube(1, -1, 0);
    case Direction.SouthEast:
      return cube(1, 0, -1);
    case Direction.South:
      return cube(0, 1, -1);
    case Direction.SouthWest:
      return cube(-1, 1, 0);
    case Direction.NorthWest:
      return cube(-1, 0, 1);
  }
};
const move = (p: Cube, direction: Direction) => add(p, getDelta(direction));

const distance = (a: Cube, b: Cube) => {
  const vector = subtract(a, b);
  return (Math.abs(vector.q) + Math.abs(vector.r) + Math.abs(vector.s)) / 2;
};

function* positions(path: Direction[]) {
  let position = START_POSITION;
  yield position;

  for (const direction of path) {
    position = move(position, direction);
    yield position;
  }
}

export const computeDistance = (path: Direction[]) => {
  const position = positions(path).reduce((_, p) => p);
  return distance(START_POSITION, position);
};

const START_POSITION = cube(0, 0, 0);

export const part1 = (input: string) => {
  const path = parsePath(input);
  return computeDistance(path);
};

export const part2 = (input: string) => {
  const path = parsePath(input);
  return maxOf(positions(path), (p) => distance(START_POSITION, p));
};

await run(import.meta, { part1, part2 });
