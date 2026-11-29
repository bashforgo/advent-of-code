import { run } from "@utilities/solution.ts";
import { throw_ } from "@utilities/throw.ts";

interface Aunt {
  id: number;
  items: Map<string, number>;
}
const parseAunts = (input: string) => {
  const lines = input.trim().split("\n");
  return lines.map((line) => {
    const [, id, item1, item1Amount, item2, item2Amount, item3, item3Amount] =
      line.match(/Sue (\d+): (\w+): (\d+), (\w+): (\d+), (\w+): (\d+)/) ??
      throw_();
    return {
      id: Number(id),
      items: new Map([
        [item1, Number(item1Amount)],
        [item2, Number(item2Amount)],
        [item3, Number(item3Amount)],
      ]),
    } satisfies Aunt;
  });
};

const target = new Map([
  ["children", 3],
  ["cats", 7],
  ["samoyeds", 2],
  ["pomeranians", 3],
  ["akitas", 0],
  ["vizslas", 0],
  ["goldfish", 5],
  ["trees", 3],
  ["cars", 2],
  ["perfumes", 1],
]);

export const part1 = (input: string) => {
  const aunts = parseAunts(input);
  return (
    aunts.find((aunt) => {
      for (const [item, amount] of aunt.items) {
        if (target.get(item) !== amount) {
          return false;
        }
      }
      return true;
    }) ?? throw_()
  ).id;
};

export const part2 = (input: string) => {
  const aunts = parseAunts(input);
  const greaterThanItems = new Set(["cats", "trees"]);
  const lessThanItems = new Set(["pomeranians", "goldfish"]);
  const equalItems = new Set([
    "children",
    "samoyeds",
    "akitas",
    "vizslas",
    "cars",
    "perfumes",
  ]);

  return (
    aunts.find((aunt) => {
      for (const [item, amount] of aunt.items) {
        const targetAmount = target.get(item) ?? throw_();
        if (lessThanItems.has(item) && amount >= targetAmount) {
          return false;
        }
        if (greaterThanItems.has(item) && amount <= targetAmount) {
          return false;
        }
        if (equalItems.has(item) && amount !== targetAmount) {
          return false;
        }
      }
      return true;
    }) ?? throw_()
  ).id;
};

await run(import.meta, { part1, part2 });
