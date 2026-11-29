import { mapValues } from "@std/collections";
import { run } from "@utilities/solution.ts";
import { throw_ } from "@utilities/throw.ts";

const markerRegExp = /(?<marker>\((?<length>\d+)x(?<times>\d+)\))/dg;

export const decompress = (input: string) => {
  let i = 0;
  let result = "";
  for (const match of input.matchAll(markerRegExp)) {
    if (match.index < i) continue;

    const { length, times } = mapValues(match.groups ?? throw_(), Number);
    const [markerStart, markerEnd] = (
      (match.indices ?? throw_()).groups ?? throw_()
    ).marker;

    const beforeMarker = input.slice(i, markerStart);
    i = markerEnd + length;
    const stringToRepeat = input.slice(markerEnd, i);
    result = `${result}${beforeMarker}${stringToRepeat.repeat(times)}`;
  }

  result = `${result}${input.slice(i)}`;
  return result;
};

export const part1 = (input: string) => {
  return decompress(input.trim()).length;
};

export const decompressRecursive = (input: string): string => {
  let i = 0;
  let result = "";
  for (const match of input.matchAll(markerRegExp)) {
    if (match.index < i) continue;

    const { length, times } = mapValues(match.groups ?? throw_(), Number);
    const [markerStart, markerEnd] = (
      (match.indices ?? throw_()).groups ?? throw_()
    ).marker;

    const beforeMarker = input.slice(i, markerStart);
    i = markerEnd + length;
    const stringToRepeat = decompressRecursive(input.slice(markerEnd, i));
    result = `${result}${beforeMarker}${stringToRepeat.repeat(times)}`;
  }

  result = `${result}${input.slice(i)}`;
  return result;
};

export const decompressRecursiveLength = (input: string): number => {
  let i = 0;
  let result = 0;
  for (const match of input.matchAll(markerRegExp)) {
    if (match.index < i) continue;

    const { length, times } = mapValues(match.groups ?? throw_(), Number);
    const [markerStart, markerEnd] = (
      (match.indices ?? throw_()).groups ?? throw_()
    ).marker;

    const beforeMarker = input.slice(i, markerStart);
    i = markerEnd + length;
    const stringToRepeat = decompressRecursiveLength(input.slice(markerEnd, i));
    result += beforeMarker.length + stringToRepeat * times;
  }

  result += input.length - i;
  return result;
};

export const part2 = (input: string) => {
  return decompressRecursiveLength(input.trim());
};

await run(import.meta, { part1, part2 });
