import {
  Direction,
  getNextDirectionClockwise,
} from "@utilities/grid/Direction.ts";
import { getAdjacentPoint } from "@utilities/grid/getAdjacentPoint.ts";
import { getPoint } from "@utilities/grid/getPoint.ts";
import { Grid } from "@utilities/grid/Grid.ts";
import { isInBounds } from "@utilities/grid/isInBounds.ts";
import { isSamePoint } from "@utilities/grid/isSamePoint.ts";
import { Point, point } from "@utilities/grid/Point.ts";
import { ObjectSet } from "@utilities/ObjectSet.ts";
import { run } from "@utilities/solution.ts";
import { throw_ } from "@utilities/throw.ts";

enum Tile {
  Empty = ".",
  Obstacle = "#",
}

const parseMap = (input: string) => {
  const lines = input.trim().split("\n");
  const map: Grid<Tile> = lines.map((row) =>
    row.split("").map((c) => {
      switch (c) {
        case "#":
          return Tile.Obstacle;
        default:
          return Tile.Empty;
      }
    }),
  );
  const robotY = lines.findIndex((line) => line.includes("^"));
  const robotX = lines[robotY].indexOf("^");
  return { map, robot: point(robotX, robotY) };
};

const walk = (map: Grid<Tile>, robot: Point) => {
  const getNextTurn = (
    robot: Point,
    direction: Direction,
  ): [isTurn: boolean, turnPoint: Point] => {
    let position = robot;
    while (true) {
      const next = getAdjacentPoint(position, direction);
      if (!isInBounds(map, next)) {
        return [false, position];
      } else if (getPoint(map, next) === Tile.Empty) {
        position = next;
      } else {
        return [true, position];
      }
    }
  };

  const path = new ObjectSet<{ direction: Direction; position: Point }>();

  let direction = Direction.North;
  let position = robot;
  let isLoop: boolean;
  path.add({ direction, position });

  while (true) {
    const [isTurn, turnPoint] = getNextTurn(position, direction);

    position = turnPoint;
    direction = isTurn ? getNextDirectionClockwise(direction) : direction;

    isLoop = path.has({ direction, position });
    if (isLoop) break;

    path.add({ direction, position });

    if (!isTurn) break;
  }

  const steps = function* () {
    const iterator = Iterator.from(path);
    let { position, direction } = iterator.next().value ?? throw_();

    yield position;

    for (const next of iterator) {
      while (!isSamePoint(position, next.position)) {
        position = getAdjacentPoint(position, direction);
        yield position;
      }
      direction = next.direction;
    }
  };

  return [steps, isLoop] as const;
};

// eslint-disable-next-line @typescript-eslint/no-unused-vars -- kept for debugging
const printMap = (map: Grid<Tile>, robot: Point) => {
  const lines = map.map((row, y) =>
    row.map((tile, x) => (isSamePoint(robot, point(x, y)) ? "@" : tile)),
  );
  console.log(lines.map((line) => line.join("")).join("\n"));
};

export const part1 = (input: string) => {
  const { map, robot } = parseMap(input);
  const [steps] = walk(map, robot);
  const uniquePoints = ObjectSet.from(steps());
  return uniquePoints.size;
};

export const part2 = (input: string) => {
  const { map, robot } = parseMap(input);
  const [steps] = walk(map, robot);
  const loopOpportunities = new ObjectSet<Point>();
  for (const step of steps()) {
    if (isSamePoint(step, robot)) continue;
    if (loopOpportunities.has(step)) continue;

    map[step.y][step.x] = Tile.Obstacle;
    const [, isLoop] = walk(map, robot);
    if (isLoop) loopOpportunities.add(step);
    map[step.y][step.x] = Tile.Empty;
  }
  return loopOpportunities.size;
};

await run(import.meta, { part1, part2 });
