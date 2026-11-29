import { sumOf, takeWhile } from "@std/collections";
import { parse } from "@std/csv";
import { transpose } from "@utilities/grid/transpose.ts";
import { identity } from "@utilities/identity.ts";
import { productOf } from "@utilities/productOf.ts";
import { run } from "@utilities/solution.ts";
import { toEnum } from "@utilities/toEnum.ts";

enum Operation {
  Add = "+",
  Multiply = "*",
}

interface Problem {
  numbers: number[];
  operation: Operation;
}

const computeProblem = ({ numbers, operation }: Problem): number => {
  switch (operation) {
    case Operation.Add:
      return sumOf(numbers, identity);
    case Operation.Multiply:
      return productOf(numbers, identity);
  }
};

export const part1 = (input: string) => {
  const table = parse(
    input
      .trim()
      .replaceAll(/^[ ]*|[ ]*$/gm, "")
      .replaceAll(/[ ]+/g, " "),
    { separator: " " },
  );

  const problems = transpose(table).map((row): Problem => {
    const numbers = row.slice(0, -1).map((n) => Number(n));
    const operation = toEnum(Operation, row.at(-1));
    return { numbers, operation };
  });

  return sumOf(problems, (p) => computeProblem(p));
};

export const part2 = (input: string) => {
  const table = input
    .replace(/\n$/, "")
    .split("\n")
    .map((line) => line.split(""));
  const transposed = transpose(table);

  let sum = 0;
  const lineIterator = transposed.values();
  while (true) {
    const problemSection = takeWhile(
      lineIterator,
      (line) => line.join("").trim() !== "",
    );
    if (problemSection.length === 0) break;
    const operation = toEnum(Operation, problemSection.at(0)?.at(-1));
    const numbers = problemSection.map((line) =>
      Number(line.slice(0, -1).join("").trim()),
    );
    sum += computeProblem({ numbers, operation });
  }

  return sum;
};

await run(import.meta, { part1, part2 });
