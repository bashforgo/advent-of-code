import { unreachable } from "@std/assert";
import { sumOf } from "@std/collections";
import { run } from "@utilities/solution.ts";

const parseInput = (input: string) => {
  const lines = input.trim().split("\n");
  return { barcodes: lines };
};

const WILDCARD = "?";

export const computeMinimumNumberOfInstructionsForBarcode = (
  barcode: string,
) => {
  const usedColors = new Set(barcode.replaceAll(WILDCARD, "").split(""));
  if (usedColors.size <= 1) return 1;

  patternLength: for (
    let patternLength = 2;
    patternLength <= barcode.length;
    patternLength++
  ) {
    for (let chunk = 0; chunk < patternLength; chunk++) {
      let requiredColor: string | null = null;
      for (let i = 0; chunk + i < barcode.length; i += patternLength) {
        const color = barcode[chunk + i];
        if (color === WILDCARD) continue;
        requiredColor ??= color;
        if (color !== requiredColor) continue patternLength;
      }
    }

    return patternLength;
  }

  unreachable();
};

export const part1 = (input: string) => {
  const { barcodes } = parseInput(input);
  return sumOf(barcodes, computeMinimumNumberOfInstructionsForBarcode);
};

export const part2 = (input: string) => {
  const { barcodes } = parseInput(input);
  return computeMinimumNumberOfInstructionsForBarcode(barcodes.join(""));
};

await run(import.meta, { part1, part2 });
