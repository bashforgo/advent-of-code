import { run } from "@utilities/solution.ts";
import { throw_ } from "@utilities/throw.ts";

enum InstructionType {
  Value = "Value",
  And = "And",
  Or = "Or",
  LShift = "LShift",
  RShift = "RShift",
  Not = "Not",
  Passthrough = "Passthrough",
}

type Instruction =
  | { type: InstructionType.Value; value: string; output: string }
  | {
      type: InstructionType.And | InstructionType.Or;
      left: string;
      right: string;
      output: string;
    }
  | {
      type: InstructionType.LShift | InstructionType.RShift;
      input: string;
      value: number;
      output: string;
    }
  | { type: InstructionType.Not; input: string; output: string };

const parseInstructions = (input: string) =>
  input
    .trim()
    .split("\n")
    .map((line): Instruction => {
      let match = line.match(/^(\w+) -> (\w+)$/);
      if (match != null) {
        const [, value, output] = match;
        return { type: InstructionType.Value, value, output };
      }

      match = line.match(/^(\w+) (AND|OR) (\w+) -> (\w+)$/);
      if (match != null) {
        const [, left, type, right, output] = match;
        return {
          type: type === "AND" ? InstructionType.And : InstructionType.Or,
          left,
          right,
          output,
        };
      }

      match = line.match(/^(\w+) (LSHIFT|RSHIFT) (\d+) -> (\w+)$/);
      if (match != null) {
        const [, input, type, value, output] = match;
        return {
          type:
            type === "LSHIFT" ? InstructionType.LShift : InstructionType.RShift,
          input,
          value: Number(value),
          output,
        };
      }

      match = line.match(/^NOT (\w+) -> (\w+)$/);
      if (match != null) {
        const [, input, output] = match;
        return { type: InstructionType.Not, input, output };
      }

      throw new Error();
    });

export const createCircuit = (input: string) => {
  const wires = new Map<string, number>();

  const instructionsByOutput = new Map(
    parseInstructions(input).map((instruction) => [
      instruction.output,
      instruction,
    ]),
  );

  const getWireValue = (wire: string): number => {
    const staticValue = Number(wire);
    if (!Number.isNaN(staticValue)) return staticValue;
    return wires.get(wire) ?? computeWireValue(wire);
  };

  const computeWireValue = (wire: string): number => {
    const instruction = instructionsByOutput.get(wire) ?? throw_();

    const value = (() => {
      switch (instruction.type) {
        case InstructionType.Value: {
          return getWireValue(instruction.value);
        }
        case InstructionType.And: {
          const left = getWireValue(instruction.left);
          const right = getWireValue(instruction.right);
          return left & right;
        }
        case InstructionType.Or: {
          const left = getWireValue(instruction.left);
          const right = getWireValue(instruction.right);
          return left | right;
        }
        case InstructionType.LShift: {
          const input = getWireValue(instruction.input);
          return input << instruction.value;
        }
        case InstructionType.RShift: {
          const input = getWireValue(instruction.input);
          return input >> instruction.value;
        }
        case InstructionType.Not: {
          const input = getWireValue(instruction.input);
          return ~input;
        }
      }
    })();

    wires.set(wire, value);
    return value;
  };

  return { wires, getWireValue };
};

export const part1 = (input: string) => {
  const { getWireValue } = createCircuit(input);
  return getWireValue("a");
};

export const part2 = (input: string) => {
  const { wires, getWireValue } = createCircuit(input);
  wires.set("b", part1(input));
  return getWireValue("a");
};

await run(import.meta, { part1, part2 });
