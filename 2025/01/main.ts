import { run } from "@utilities/solution.ts";
import { toEnum } from "@utilities/toEnum.ts";

const STARTING_POSITION = 50;
const PASSWORD_POSITION = 0;
const FIRST_POSITION = 0;
const LAST_POSITION = 99;

enum Direction {
  LEFT = "L",
  RIGHT = "R",
}

interface Rotation {
  direction: Direction;
  amount: number;
}

const parseRotations = (input: string) =>
  input
    .trim()
    .split("\n")
    .map((line): Rotation => {
      const direction = toEnum(Direction, line.charAt(0));
      const amount = Number(line.slice(1));
      return { direction, amount };
    });

export const part1 = (input: string) => {
  const rotations = parseRotations(input);
  let currentPosition = STARTING_POSITION;
  let numberOfClicksAtPasswordPosition = 0;

  for (const rotation of rotations) {
    const direction = rotation.direction === Direction.LEFT ? -1 : 1;

    for (let i = 0; i < rotation.amount; i++) {
      currentPosition += direction;

      if (currentPosition < FIRST_POSITION) {
        currentPosition = LAST_POSITION;
      } else if (currentPosition > LAST_POSITION) {
        currentPosition = FIRST_POSITION;
      }
    }

    if (currentPosition === PASSWORD_POSITION) {
      numberOfClicksAtPasswordPosition++;
    }
  }

  return numberOfClicksAtPasswordPosition;
};

export const part2 = (input: string) => {
  const rotations = parseRotations(input);
  let currentPosition = STARTING_POSITION;
  let numberOfClicksAtPasswordPosition = 0;

  for (const rotation of rotations) {
    const direction = rotation.direction === Direction.LEFT ? -1 : 1;

    for (let i = 0; i < rotation.amount; i++) {
      currentPosition += direction;

      if (currentPosition < FIRST_POSITION) {
        currentPosition = LAST_POSITION;
      } else if (currentPosition > LAST_POSITION) {
        currentPosition = FIRST_POSITION;
      }

      if (currentPosition === PASSWORD_POSITION) {
        numberOfClicksAtPasswordPosition++;
      }
    }
  }

  return numberOfClicksAtPasswordPosition;
};

await run(import.meta, { part1, part2 });
