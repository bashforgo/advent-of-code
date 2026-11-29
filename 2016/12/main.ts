import { unreachable } from "@std/assert";
import { run } from "@utilities/solution.ts";
import { throw_ } from "@utilities/throw.ts";
import { toEnum } from "@utilities/toEnum.ts";

enum InstructionType {
  cpy = "cpy",
  inc = "inc",
  dec = "dec",
  jnz = "jnz",
}

type Instruction =
  | { type: InstructionType.cpy; x: string | number; y: string }
  | { type: InstructionType.inc; x: string }
  | { type: InstructionType.dec; x: string }
  | { type: InstructionType.jnz; x: string | number; y: number };

const parseInstructions = (input: string) => {
  const lines = input.trim().split("\n");
  return lines.map((line): Instruction => {
    const match =
      line.match(/(?<type>cpy) (?<x>[a-d]|-?\d+) (?<y>[a-d])/) ??
      line.match(/(?<type>inc|dec) (?<x>[a-d])/) ??
      line.match(/(?<type>jnz) (?<x>[a-d]|-?\d+) (?<y>-?\d+)/) ??
      unreachable();

    const { type, x, y } = match.groups ?? throw_();

    switch (toEnum(InstructionType, type)) {
      case InstructionType.cpy:
        return {
          type: InstructionType.cpy,
          x: ((nx) => (Number.isNaN(nx) ? x : nx))(Number(x)),
          y,
        };
      case InstructionType.inc:
        return { type: InstructionType.inc, x };
      case InstructionType.dec:
        return { type: InstructionType.dec, x };
      case InstructionType.jnz:
        return { type: InstructionType.jnz, x, y: Number(y) };
    }

    unreachable();
  });
};

const interpret = (
  instructions: Instruction[],
  initialValues?: Record<string, number>,
) => {
  const registers: Record<string, number> = {
    a: 0,
    b: 0,
    c: 0,
    d: 0,
    ...initialValues,
  };
  let pointer = 0;

  const getRegisterOrValue = (x: string | number) =>
    typeof x === "string" ? registers[x] : x;

  while (pointer < instructions.length) {
    const instruction = instructions[pointer];

    switch (instruction.type) {
      case InstructionType.cpy:
        registers[instruction.y] = getRegisterOrValue(instruction.x);
        pointer++;
        break;
      case InstructionType.inc:
        registers[instruction.x]++;
        pointer++;
        break;
      case InstructionType.dec:
        registers[instruction.x]--;
        pointer++;
        break;
      case InstructionType.jnz:
        pointer += getRegisterOrValue(instruction.x) !== 0 ? instruction.y : 1;
        break;
    }
  }

  return registers;
};
export const part1 = (input: string) => {
  return interpret(parseInstructions(input)).a;
};

export const part2 = (input: string) => {
  return interpret(parseInstructions(input), { c: 1 }).a;
};

await run(import.meta, { part1, part2 });
