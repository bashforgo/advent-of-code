import { unreachable } from "@std/assert";
import { bfs } from "@utilities/bfs.ts";
import { Point, point } from "@utilities/grid/Point.ts";
import { run } from "@utilities/solution.ts";
import { throw_ } from "@utilities/throw.ts";
import { init } from "z3-solver";

const SHOVEL = "SHOVEL";
const X = "X";

export enum InstructionType {
  At = "At",
  From = "From",
  Between = "Between",
}

export type Instruction =
  | {
      type: InstructionType.At;
      target: string;
      at: Point;
    }
  | {
      type: InstructionType.From;
      target: string;
      from: string;
      offset: Point;
    }
  | {
      type: InstructionType.Between;
      target: string;
      between: [string, string];
    };

export const parseInput = (input: string) => {
  const TARGET_REGEXP = /^(?<target>[A-Z]+) is at (?<x>-?\d+),(?<y>-?\d+)$/;
  const FROM_REGEXP =
    /^(?<target>[A-Z]+) is (?<x>[+-]?\d+),(?<y>[+-]?\d+) from (?<from>[A-Z]+)$/;
  const BETWEEN_REGEXP =
    /^(?<target>[A-Z]+) is between (?<first>[A-Z]+) and (?<second>[A-Z]+)$/;

  const lines = input.trim().split("\n");
  const instructions = lines.map((line) => {
    let match: RegExpMatchArray | null;

    if ((match = line.match(TARGET_REGEXP))) {
      const { target, x, y } = match.groups ?? throw_();
      return {
        type: InstructionType.At,
        target,
        at: point(Number(x), Number(y)),
      } satisfies Instruction;
    }

    if ((match = line.match(FROM_REGEXP))) {
      const { target, x, y, from } = match.groups ?? throw_();
      return {
        type: InstructionType.From,
        target,
        from,
        offset: point(Number(x), Number(y)),
      } satisfies Instruction;
    }

    if ((match = line.match(BETWEEN_REGEXP))) {
      const { target, first, second } = match.groups ?? throw_();
      return {
        type: InstructionType.Between,
        target,
        between: [first, second],
      } satisfies Instruction;
    }

    unreachable();
  });
  return { instructions };
};

const computeRelevantInstructions = (
  instructions: Instruction[],
  target: string,
) => {
  const references = new Map<string, Set<Instruction>>();
  const addReference = (target: string, instruction: Instruction) => {
    references.getOrInsertComputed(target, () => new Set()).add(instruction);
  };

  for (const instruction of instructions) {
    const { target } = instruction;
    addReference(target, instruction);

    switch (instruction.type) {
      case InstructionType.At: {
        break;
      }

      case InstructionType.From: {
        const { from } = instruction;
        addReference(from, instruction);
        break;
      }

      case InstructionType.Between: {
        const {
          between: [a, b],
        } = instruction;
        addReference(a, instruction);
        addReference(b, instruction);
        break;
      }
    }
  }

  const { previous } = bfs(target, function* (node) {
    for (const instruction of references.get(node) ?? []) {
      const { target } = instruction;
      yield target;

      switch (instruction.type) {
        case InstructionType.At: {
          break;
        }

        case InstructionType.From: {
          const { from } = instruction;
          yield from;
          break;
        }

        case InstructionType.Between: {
          const {
            between: [a, b],
          } = instruction;
          yield a;
          yield b;
          break;
        }
      }
    }
  });

  const relevantInstructions = new Set(
    previous.keys().flatMap<Instruction>((k) => references.get(k) ?? new Set()),
  );

  return { relevantInstructions };
};

const solve = async (instructions: Instruction[], target: string) => {
  const { Context } = await init();

  const x = await solveAxis("x");
  const y = await solveAxis("y");

  return point(x, y);

  async function solveAxis(axis: "x" | "y") {
    const ctx = new Context("main");
    const solver = new ctx.Solver();

    for (const instruction of instructions) {
      switch (instruction.type) {
        case InstructionType.At: {
          at(instruction);
          break;
        }

        case InstructionType.From: {
          from(instruction);
          break;
        }
        case InstructionType.Between: {
          between(instruction);
          break;
        }
      }
    }

    const result = await solver.check();
    if (result !== "sat") {
      const unsat = solver.unsatCore();
      const message = Iterator.from(unsat).map(String).toArray().join("\n");
      throw_(message);
    }

    const model = solver.model();

    const targetReal = ctx.Real.const(target);
    const value = model.get(targetReal);
    if (!ctx.isRealVal(value)) throw_();

    return value.asNumber();

    function at({
      target,
      at,
    }: Extract<Instruction, { type: InstructionType.At }>) {
      const targetReal = ctx.Real.const(target);
      const atReal = ctx.Real.val(valueOf(at));

      solver.addAndTrack(
        targetReal.eq(atReal),
        ctx.Bool.const(`${target} = ${String(at.x)};${String(at.y)}`),
      );
    }

    function from({
      target,
      from,
      offset,
    }: Extract<Instruction, { type: InstructionType.From }>) {
      const targetReal = ctx.Real.const(target);
      const fromReal = ctx.Real.const(from);
      const offsetReal = ctx.Real.val(valueOf(offset));

      solver.addAndTrack(
        targetReal.eq(fromReal.add(offsetReal)),
        ctx.Bool.const(
          `${target} = ${from} + ${String(offset.x)};${String(offset.y)}`,
        ),
      );
    }

    function between({
      target,
      between: [a, b],
    }: Extract<Instruction, { type: InstructionType.Between }>) {
      const _2 = ctx.Real.val(2);
      const targetReal = ctx.Real.const(target);
      const aReal = ctx.Real.const(a);
      const bReal = ctx.Real.const(b);

      solver.addAndTrack(
        targetReal.mul(_2).eq(aReal.add(bReal)),
        ctx.Bool.const(`${target} = ${a} + ${b} / 2`),
      );
    }

    function valueOf(point: Point) {
      return point[axis];
    }
  }
};

export const part1 = async (input: string) => {
  const { instructions } = parseInput(input);

  const target = SHOVEL;
  const { relevantInstructions } = computeRelevantInstructions(
    instructions,
    target,
  );
  const shovel = await solve([...relevantInstructions], target);

  return `${String(shovel.x)},${String(shovel.y)}`;
};

export const part2 = async (input: string) => {
  const { instructions } = parseInput(input);

  const target = X;
  const { relevantInstructions } = computeRelevantInstructions(
    instructions,
    target,
  );
  const x = await solve([...relevantInstructions], target);

  return `${String(x.x)},${String(x.y)}`;
};

await run(import.meta, { part1, part2 });
