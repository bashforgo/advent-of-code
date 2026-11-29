import { sumOf } from "@std/collections";
import { run } from "@utilities/solution.ts";
import { throw_ } from "@utilities/throw.ts";

const mulExpressionRegex = /mul\((\d{1,3}),(\d{1,3})\)/;
const doExpressionRegex = /do\(\)/;
const doNotExpressionRegex = /don't\(\)/;
const expressionRegex = new RegExp(
  `(${mulExpressionRegex.source}|${doExpressionRegex.source}|${doNotExpressionRegex.source})`,
  "g",
);

const parseExpressions = (input: string) =>
  input.match(expressionRegex) ?? throw_();

const sumMulExpressions = (mulExpressions: string[]) =>
  sumOf(mulExpressions, (expression) => {
    const [, a, b] = expression.match(mulExpressionRegex) ?? throw_();
    return Number(a) * Number(b);
  });

export const part1 = (input: string) => {
  const expressions = parseExpressions(input);

  const mulExpressions = expressions.filter((expression) =>
    expression.match(mulExpressionRegex),
  );

  return sumMulExpressions(mulExpressions);
};

export const part2 = (input: string) => {
  const expressions = parseExpressions(input);

  let isEnabled = true;
  const enabledMulExpressions = expressions.filter((expression) => {
    if (expression.match(doNotExpressionRegex)) {
      isEnabled = false;
    }

    if (expression.match(doExpressionRegex)) {
      isEnabled = true;
    }

    return isEnabled && expression.match(mulExpressionRegex);
  });

  return sumMulExpressions(enabledMulExpressions);
};

await run(import.meta, { part1, part2 });
