import { sumOf } from "@std/collections";
import { run } from "@utilities/solution.ts";

const parseWords = (input: string) => input.trim().split("\n");

export const part1 = (input: string) => {
  const words = parseWords(input);
  const hasThreeVowelsRegExp = /(.*[aeiou]){3}/;
  const hasDoubleLetterRegExp = /(.)\1/;
  const hasDisallowedStringsRegExp = /ab|cd|pq|xy/;

  return sumOf(words, (word) => {
    const isNice =
      hasThreeVowelsRegExp.test(word) &&
      hasDoubleLetterRegExp.test(word) &&
      !hasDisallowedStringsRegExp.test(word);
    return isNice ? 1 : 0;
  });
};

export const part2 = (input: string) => {
  const words = parseWords(input);
  const pairRepeatsRegExp = /(..).*\1/;
  const letterRepeatsWithGapRegExp = /(.).\1/;

  return sumOf(words, (word) => {
    const isNice =
      pairRepeatsRegExp.test(word) && letterRepeatsWithGapRegExp.test(word);
    return isNice ? 1 : 0;
  });
};

await run(import.meta, { part1, part2 });
