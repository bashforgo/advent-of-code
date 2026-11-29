import { unreachable } from "@std/assert";
import { associateBy } from "@std/collections";
import { identity } from "@utilities/identity.ts";
import { productOf } from "@utilities/productOf.ts";
import { run } from "@utilities/solution.ts";
import { throw_ } from "@utilities/throw.ts";

enum InstructionType {
  Input = "Input",
  Give = "Give",
}

enum GiveTargetType {
  Bot = "Bot",
  Output = "Output",
}

type GiveTarget =
  | { type: GiveTargetType.Bot; bot: number }
  | { type: GiveTargetType.Output; output: number };

interface InputInstruction {
  type: InstructionType.Input;
  value: number;
  bot: number;
}

interface GiveInstruction {
  type: InstructionType.Give;
  bot: number;
  low: GiveTarget;
  high: GiveTarget;
}

type Instruction = InputInstruction | GiveInstruction;

const parseInstructions = (input: string) => {
  const lines = input.trim().split("\n");
  return lines.map((line): Instruction => {
    const inputMatch = line.match(
      /value (?<value>\d+) goes to bot (?<bot>\d+)/,
    );
    if (inputMatch != null) {
      const { value, bot } = inputMatch.groups ?? throw_();
      return {
        type: InstructionType.Input,
        value: Number(value),
        bot: Number(bot),
      };
    }

    const giveMatch = line.match(
      /bot (?<bot>\d+) gives low to (?<lowType>bot|output) (?<lowValue>\d+) and high to (?<highType>bot|output) (?<highValue>\d+)/,
    );
    if (giveMatch != null) {
      const { bot, lowType, lowValue, highType, highValue } =
        giveMatch.groups ?? throw_();
      return {
        type: InstructionType.Give,
        bot: Number(bot),
        low:
          lowType === "bot"
            ? { type: GiveTargetType.Bot, bot: Number(lowValue) }
            : { type: GiveTargetType.Output, output: Number(lowValue) },
        high:
          highType === "bot"
            ? { type: GiveTargetType.Bot, bot: Number(highValue) }
            : { type: GiveTargetType.Output, output: Number(highValue) },
      };
    }

    unreachable();
  });
};

const runBots = (instructions: Instruction[]) => {
  const bots = new Map<number, number>();
  const botLog = new Map<
    number,
    { instruction: GiveInstruction; values: [number, number] }[]
  >();
  const outputs = new Map<number, number[]>();

  const giveInstructions = instructions.filter(
    (i) => i.type === InstructionType.Give,
  );
  const giveInstructionsByBot = associateBy(giveInstructions, (instruction) =>
    String(instruction.bot),
  );

  const inputInstructions = instructions.filter(
    (i) => i.type === InstructionType.Input,
  );
  for (const { value, bot } of inputInstructions) {
    giveToBot(bot, value);
  }

  return { bots, botLog, outputs };

  function give(target: GiveTarget, value: number) {
    switch (target.type) {
      case GiveTargetType.Bot: {
        const { bot } = target;
        giveToBot(bot, value);
        break;
      }
      case GiveTargetType.Output: {
        const { output } = target;
        giveToOutput(output, value);
        break;
      }
    }
  }

  function giveToBot(bot: number, value: number) {
    const heldValue = bots.get(bot);

    if (heldValue == null) {
      bots.set(bot, value);
      return;
    }

    bots.delete(bot);

    const low = Math.min(heldValue, value);
    const high = Math.max(heldValue, value);

    const giveInstruction = giveInstructionsByBot[bot];
    give(giveInstruction.low, low);
    give(giveInstruction.high, high);

    const log = botLog.get(bot) ?? [];
    botLog.set(bot, [
      ...log,
      {
        instruction: giveInstruction,
        values: [low, high],
      },
    ]);
  }

  function giveToOutput(output: number, value: number) {
    const outputValues = outputs.get(output) ?? [];
    outputs.set(output, [...outputValues, value]);
  }
};

interface Options {
  lowValue?: number;
  highValue?: number;
}

export const part1 = (
  input: string,
  { lowValue = 17, highValue = 61 }: Options = {},
) => {
  const { botLog } = runBots(parseInstructions(input));
  const predicate = (low: number, high: number) =>
    low === lowValue && high === highValue;
  const [targetBot] =
    botLog
      .entries()
      .find(([_, log]) => log.some(({ values: [l, h] }) => predicate(l, h))) ??
    throw_();
  return targetBot;
};

export const part2 = (input: string) => {
  const { outputs } = runBots(parseInstructions(input));
  return productOf(
    [
      ...(outputs.get(0) ?? throw_()),
      ...(outputs.get(1) ?? throw_()),
      ...(outputs.get(2) ?? throw_()),
    ],
    identity,
  );
};

await run(import.meta, { part1, part2 });
