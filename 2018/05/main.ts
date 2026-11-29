import { minOf } from "@std/collections";
import { range } from "@utilities/range.ts";
import { run } from "@utilities/solution.ts";

const A_CHAR_CODE = "a".charCodeAt(0);
const Z_CHAR_CODE = "z".charCodeAt(0);

const REACT_REG_EXP = new RegExp(
  range(A_CHAR_CODE, Z_CHAR_CODE)
    .map((charCode) => {
      const char = String.fromCharCode(charCode);
      const upper = char.toUpperCase();
      return `${char}${upper}|${upper}${char}`;
    })
    .toArray()
    .join("|"),
  "g",
);

const react = (inputPolymer: string) => {
  let polymer = inputPolymer;
  while (true) {
    const newPolymer = polymer.replaceAll(REACT_REG_EXP, "");
    if (newPolymer === polymer) return polymer;
    polymer = newPolymer;
  }
};
export const part1 = (input: string) => {
  const initialPolymer = input.trim();
  return react(initialPolymer).length;
};

export const part2 = (input: string) => {
  const initialPolymer = input.trim();
  const units = range(A_CHAR_CODE, Z_CHAR_CODE)
    .map((charCode) => String.fromCharCode(charCode))
    .toArray();
  const reactionResultsByRemovingUnit = units.map((unit) => {
    const polymer = initialPolymer.replaceAll(new RegExp(unit, "gi"), "");
    return react(polymer);
  });
  return minOf(reactionResultsByRemovingUnit, (polymer) => polymer.length);
};

await run(import.meta, { part1, part2 });
