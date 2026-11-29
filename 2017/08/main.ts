import { unreachable } from "@std/assert";
import { maxBy } from "@std/collections";
import { identity } from "@utilities/identity.ts";
import { run } from "@utilities/solution.ts";
import { toEnum } from "@utilities/toEnum.ts";

enum OperationType {
  inc = "inc",
  dec = "dec",
}

enum ComparisonType {
  GreaterThan = ">",
  LessThan = "<",
  GreaterThanOrEqual = ">=",
  LessThanOrEqual = "<=",
  Equal = "==",
  NotEqual = "!=",
}

interface Condition {
  register: string;
  comparison: ComparisonType;
  value: number;
}

interface Operation {
  register: string;
  type: OperationType;
  value: number;
  condition: Condition;
}

const parseOperations = (input: string): Operation[] => {
  const lines = input.trim().split("\n");
  return lines.map((line) => {
    const match =
      line.match(
        /(?<register>\w+) (?<type>inc|dec) (?<value>-?\d+) if (?<conditionRegister>\w+) (?<comparison>[><=!]+) (?<conditionValue>-?\d+)/,
      ) ?? unreachable();

    const {
      register,
      type,
      value,
      conditionRegister,
      comparison,
      conditionValue,
    } = match.groups ?? unreachable();
    return {
      register,
      type: toEnum(OperationType, type),
      value: Number(value),
      condition: {
        register: conditionRegister,
        comparison: toEnum(ComparisonType, comparison),
        value: Number(conditionValue),
      },
    };
  });
};

function* interpret(operations: Operation[]) {
  const registers: Record<string, number> = {};
  const getRegister = (register: string) => {
    registers[register] ??= 0;
    return registers[register];
  };
  const updateRegister = (
    register: string,
    update: (value: number) => number,
  ) => {
    registers[register] = update(getRegister(register));
  };

  for (const operation of operations) {
    const { register, type, value, condition } = operation;

    const shouldExecute = (() => {
      const registerValue = getRegister(condition.register);
      switch (condition.comparison) {
        case ComparisonType.GreaterThan:
          return registerValue > condition.value;
        case ComparisonType.LessThan:
          return registerValue < condition.value;
        case ComparisonType.GreaterThanOrEqual:
          return registerValue >= condition.value;
        case ComparisonType.LessThanOrEqual:
          return registerValue <= condition.value;
        case ComparisonType.Equal:
          return registerValue === condition.value;
        case ComparisonType.NotEqual:
          return registerValue !== condition.value;
      }
    })();
    if (!shouldExecute) continue;

    updateRegister(register, (registerValue) => {
      switch (type) {
        case OperationType.inc:
          return registerValue + value;
        case OperationType.dec:
          return registerValue - value;
      }
    });

    yield registers;
  }
}

export const part1 = (input: string) => {
  const operations = parseOperations(input);
  const registers = interpret(operations).reduce((_, x) => x, {});
  return maxBy(Object.values(registers), identity);
};

export const part2 = (input: string) => {
  const operations = parseOperations(input);
  const allValues = interpret(operations).flatMap((r) => Object.values(r));
  return maxBy(allValues, identity);
};

await run(import.meta, { part1, part2 });
