import { sumOf } from "@std/collections";
import { identity } from "@utilities/identity.ts";
import { range } from "@utilities/range.ts";
import { run } from "@utilities/solution.ts";
import { throw_ } from "@utilities/throw.ts";

const rcToOrdinal = (row: number, column: number) => {
  const nthDiagonal = row + column - 1;
  const topValueInDiagonal = sumOf(range(1, nthDiagonal), identity);
  const distanceFromTop = row - 1;
  return topValueInDiagonal - distanceFromTop;
};

function* codeGenerator() {
  let code = 20151125;
  while (true) {
    yield code;
    code = (code * 252533) % 33554393;
  }
}

export const part1 = (input: string) => {
  const [, row, column] = (
    input.match(/row (\d+), column (\d+)/) ?? throw_()
  ).map(Number);
  return codeGenerator()
    .drop(rcToOrdinal(row, column) - 1)
    .next().value;
};

await run(import.meta, { part1 });
