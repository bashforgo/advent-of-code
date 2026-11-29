import { sumOf } from "@std/collections";
import { getNumberOfDigits } from "@utilities/getNumberOfDigits.ts";
import { run } from "@utilities/solution.ts";
import { splitNumber } from "@utilities/splitNumber.ts";
import { throw_ } from "@utilities/throw.ts";

const parseEquations = (input: string) => {
  const lines = input.trim().split("\n");
  return lines.map((line) => {
    const [testValue, operandsString] = line.split(": ");
    const operands = operandsString.split(" ").map(Number);
    return { testValue: Number(testValue), operands };
  });
};

enum Operator {
  Add = "+",
  Multiply = "*",
  Concatenate = "||",
}

const reverseOperator = (operator: Operator, left: number, right: number) => {
  switch (operator) {
    case Operator.Add: {
      return left - right;
    }
    case Operator.Multiply: {
      const result = left / right;
      return Number.isInteger(result) ? result : NaN;
    }
    case Operator.Concatenate: {
      const rightLength = getNumberOfDigits(right);
      const [splitLeft, splitRight] = splitNumber(left, rightLength);
      return splitRight === right ? splitLeft : NaN;
    }
  }
};

const canMakeTestValue = (
  testValue: number,
  operands: number[],
  operators: Operator[],
) => {
  if (operands.length === 1) {
    return operands[0] === testValue;
  }

  for (const operator of operators) {
    const operand = operands.at(-1) ?? throw_();
    const rest = operands.slice(0, -1);
    const result = reverseOperator(operator, testValue, operand);

    if (Number.isNaN(result)) continue;
    if (canMakeTestValue(result, rest, operators)) return true;
  }

  return false;
};

const sumOfValidTestValues = (input: string, operators: Operator[]) => {
  const equations = parseEquations(input);
  const validEquations = equations.filter(({ testValue, operands }) =>
    canMakeTestValue(testValue, operands, operators),
  );
  return sumOf(validEquations, ({ testValue }) => testValue);
};

export const part1 = (input: string) =>
  sumOfValidTestValues(input, [Operator.Add, Operator.Multiply]);

export const part2 = (input: string) =>
  sumOfValidTestValues(input, [
    Operator.Add,
    Operator.Multiply,
    Operator.Concatenate,
  ]);

await run(import.meta, { part1, part2 });
