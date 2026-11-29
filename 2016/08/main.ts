import { unreachable } from "@std/assert";
import { sumOf } from "@std/collections";
import { getColumn } from "@utilities/grid/getColumn.ts";
import { getRow } from "@utilities/grid/getRow.ts";
import { Grid } from "@utilities/grid/Grid.ts";
import { point } from "@utilities/grid/Point.ts";
import { setColumn } from "@utilities/grid/setColumn.ts";
import { setPoint } from "@utilities/grid/setPoint.ts";
import { setRow } from "@utilities/grid/setRow.ts";
import { range } from "@utilities/range.ts";
import { run } from "@utilities/solution.ts";
import { toEnum } from "@utilities/toEnum.ts";

enum InstructionType {
  Rect = "rect",
  RotateRow = "rotate row",
  RotateColumn = "rotate column",
}

type Instruction =
  | { type: InstructionType.Rect; width: number; height: number }
  | { type: InstructionType.RotateRow; row: number; amount: number }
  | { type: InstructionType.RotateColumn; column: number; amount: number };

const parseInstructions = (input: string) => {
  const lines = input.trim().split("\n");
  return lines.map((line): Instruction => {
    const [, rawType, ...rest] =
      line.match(/(rect) (\d+)x(\d+)/) ??
      line.match(/(rotate row) y=(\d+) by (\d+)/) ??
      line.match(/(rotate column) x=(\d+) by (\d+)/) ??
      unreachable();
    const type = toEnum(InstructionType, rawType);

    switch (type) {
      case InstructionType.Rect: {
        const [width, height] = rest.map(Number);
        return { type, width, height };
      }
      case InstructionType.RotateRow: {
        const [row, amount] = rest.map(Number);
        return { type, row, amount };
      }
      case InstructionType.RotateColumn: {
        const [column, amount] = rest.map(Number);
        return { type, column, amount };
      }
      default:
        unreachable();
    }
  });
};

type Screen = Grid<boolean>;

const applyRect = (screen: Screen, width: number, height: number) => {
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      setPoint(screen, point(x, y), true);
    }
  }
};

const applyRotateRow = (screen: Screen, row: number, amount: number) => {
  const currentRow = getRow(screen, row);
  const shiftedPixels = currentRow.slice(0, -amount);
  const rotatedPixels = currentRow.slice(-amount);
  setRow(screen, row, [...rotatedPixels, ...shiftedPixels]);
};

const applyRotateColumn = (screen: Screen, column: number, amount: number) => {
  const currentColumn = getColumn(screen, column);
  const shiftedPixels = currentColumn.slice(0, -amount);
  const rotatedPixels = currentColumn.slice(-amount);
  setColumn(screen, column, [...rotatedPixels, ...shiftedPixels]);
};

const applyInstruction = (screen: Screen, instruction: Instruction) => {
  switch (instruction.type) {
    case InstructionType.Rect:
      applyRect(screen, instruction.width, instruction.height);
      break;
    case InstructionType.RotateRow:
      applyRotateRow(screen, instruction.row, instruction.amount);
      break;
    case InstructionType.RotateColumn:
      applyRotateColumn(screen, instruction.column, instruction.amount);
      break;
  }
};

interface Options {
  width?: number;
  height?: number;
}

export const part1 = (
  input: string,
  { width = 50, height = 6 }: Options = {},
) => {
  const instructions = parseInstructions(input);
  const screen: Screen = range(1, height)
    .map(() =>
      range(1, width)
        .map(() => false)
        .toArray(),
    )
    .toArray();

  for (const instruction of instructions) {
    applyInstruction(screen, instruction);
  }

  return sumOf(screen.flat(), (pixel) => (pixel ? 1 : 0));
};

export const part2 = (
  input: string,
  { width = 50, height = 6 }: Options = {},
) => {
  const instructions = parseInstructions(input);
  const screen: Screen = range(1, height)
    .map(() =>
      range(1, width)
        .map(() => false)
        .toArray(),
    )
    .toArray();

  for (const instruction of instructions) {
    applyInstruction(screen, instruction);
  }

  return screen
    .map((row) => row.map((pixel) => (pixel ? "#" : ".")).join(""))
    .join("\n");
};

await run(import.meta, { part1, part2 });
