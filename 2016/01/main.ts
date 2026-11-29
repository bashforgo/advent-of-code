import { unreachable } from "@std/assert";
import { ObjectMap } from "@utilities/ObjectMap.ts";
import { ObjectSet } from "@utilities/ObjectSet.ts";
import { Direction } from "@utilities/grid/Direction.ts";
import { point } from "@utilities/grid/Point.ts";
import { getAdjacentPoint } from "@utilities/grid/getAdjacentPoint.ts";
import { getManhattanDistance } from "@utilities/grid/getManhattanDistance.ts";
import { moveBy } from "@utilities/grid/moveBy.ts";
import { range } from "@utilities/range.ts";
import { run } from "@utilities/solution.ts";
import { throw_ } from "@utilities/throw.ts";
import { toEnum } from "@utilities/toEnum.ts";

enum Turn {
  Left = "L",
  Right = "R",
}

interface Instruction {
  turn: Turn;
  distance: number;
}

const parseInstructions = (input: string) =>
  input
    .trim()
    .split(", ")
    .map((s): Instruction => {
      const [, turn, distance] = s.match(/(L|R)(\d+)/) ?? throw_();
      return { turn: toEnum(Turn, turn), distance: Number(distance) };
    });

const turnToDirection = ObjectMap.from<[Turn, Direction], Direction>([
  [[Turn.Right, Direction.North], Direction.East],
  [[Turn.Right, Direction.East], Direction.South],
  [[Turn.Right, Direction.South], Direction.West],
  [[Turn.Right, Direction.West], Direction.North],
  [[Turn.Left, Direction.North], Direction.West],
  [[Turn.Left, Direction.West], Direction.South],
  [[Turn.Left, Direction.South], Direction.East],
  [[Turn.Left, Direction.East], Direction.North],
]);

export const part1 = (input: string) => {
  const instructions = parseInstructions(input);
  const initialPosition = point(0, 0);
  let position = initialPosition;
  let direction = Direction.North;
  for (const { turn, distance } of instructions) {
    direction = turnToDirection.get([turn, direction]) ?? throw_();
    position = moveBy(position, distance, direction);
  }
  return getManhattanDistance(initialPosition, position);
};

export const part2 = (input: string) => {
  const instructions = parseInstructions(input);
  const initialPosition = point(0, 0);
  const seen = ObjectSet.from([initialPosition]);
  let position = initialPosition;
  let direction = Direction.North;
  for (const { turn, distance } of instructions) {
    direction = turnToDirection.get([turn, direction]) ?? throw_();

    for (const _ of range(1, distance)) {
      position = getAdjacentPoint(position, direction);

      if (seen.has(position)) {
        return getManhattanDistance(initialPosition, position);
      }
      seen.add(position);
    }
  }
  unreachable();
};

await run(import.meta, { part1, part2 });
