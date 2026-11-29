import { Point, point } from "@utilities/grid/Point.ts";
import { printBrailleRaw } from "@utilities/grid/printBraille.ts";
import { productOf } from "@utilities/productOf.ts";
import { run } from "@utilities/solution.ts";
import { throw_ } from "@utilities/throw.ts";

interface Options {
  width?: number;
  height?: number;
}

interface Robot {
  readonly position: Point;
  readonly velocity: Point;
}

const parseRobots = (input: string) =>
  input
    .trim()
    .split("\n")
    .map((line): Robot => {
      const [, px, py, vx, vy] =
        line.match(/p=(\d+),(\d+) v=(-?\d+),(-?\d+)/) ?? throw_();
      return {
        position: point(Number(px), Number(py)),
        velocity: point(Number(vx), Number(vy)),
      };
    });

const step = (
  { position, velocity }: Robot,
  width: number,
  height: number,
): Robot => {
  const nextPosition = point(
    (position.x + velocity.x + width) % width,
    (position.y + velocity.y + height) % height,
  );
  return { position: nextPosition, velocity };
};

// eslint-disable-next-line @typescript-eslint/no-unused-vars -- kept for debugging
const print = (robots: readonly Robot[], width: number, height: number) => {
  const robotsByPosition = Map.groupBy(
    robots,
    (robot) => `${String(robot.position.x)},${String(robot.position.y)}`,
  );

  let map = "";
  for (let y = 0; y < height; y++) {
    let line = "";
    for (let x = 0; x < width; x++) {
      line += String(
        robotsByPosition.get(`${String(x)},${String(y)}`)?.length ?? ".",
      );
    }
    map += line + "\n";
  }
  console.log(map);
};

// eslint-disable-next-line @typescript-eslint/no-unused-vars -- kept for debugging
const printBraille = (
  robots: readonly Robot[],
  width: number,
  height: number,
) => {
  const robotsByPosition = Map.groupBy(
    robots,
    (robot) => `${String(robot.position.x)},${String(robot.position.y)}`,
  );
  printBrailleRaw(width, height, (point) =>
    robotsByPosition.has(`${String(point.x)},${String(point.y)}`),
  );
};

const getRobotsByQuadrant = (
  robots: readonly Robot[],
  width: number,
  height: number,
) => {
  const getQuadrant = (point: Point): number => {
    const verticalCenter = (height / 2) | 0;
    const horizontalCenter = (width / 2) | 0;

    if (point.x < horizontalCenter && point.y < verticalCenter) return 1;
    if (point.x > horizontalCenter && point.y < verticalCenter) return 2;
    if (point.x > horizontalCenter && point.y > verticalCenter) return 3;
    if (point.x < horizontalCenter && point.y > verticalCenter) return 4;

    return NaN;
  };

  const robotsByQuadrant = Map.groupBy(robots, (robot) =>
    getQuadrant(robot.position),
  );
  robotsByQuadrant.delete(NaN);

  return robotsByQuadrant;
};

export const part1 = (
  input: string,
  { width = 101, height = 103 }: Options = {},
) => {
  let updatedRobots = parseRobots(input);
  for (let i = 0; i < 100; i++) {
    updatedRobots = updatedRobots.map((robot) => step(robot, width, height));
  }

  const robotsByQuadrant = getRobotsByQuadrant(updatedRobots, width, height);
  return productOf(robotsByQuadrant.values(), (robots) => robots.length);
};

export const part2 = (
  input: string,
  { width = 101, height = 103 }: Options = {},
) => {
  let i = 0;
  let updatedRobots = parseRobots(input);
  while (++i) {
    updatedRobots = updatedRobots.map((robot) => step(robot, width, height));
    const robotsByQuadrant = getRobotsByQuadrant(updatedRobots, width, height);
    const isOddDistribution = Array.from(robotsByQuadrant.values()).some(
      (robots) => robots.length > 215,
    );
    if (isOddDistribution) break;
  }
  return i;
};

await run(import.meta, { part1, part2 });
