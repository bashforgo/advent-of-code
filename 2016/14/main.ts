import { memoize } from "@std/cache";
import { md5 } from "@utilities/md5.ts";
import { range } from "@utilities/range.ts";
import { run } from "@utilities/solution.ts";
import { throw_ } from "@utilities/throw.ts";

const solve = (salt: string, hashFunction: (input: string) => string) => {
  const checkNext1000HashesForPattern = (
    startIndex: number,
    pattern: string,
  ) => {
    return range(startIndex, startIndex + 999).some((i) => {
      const hash = hashFunction(`${salt}${String(i)}`);
      return hash.includes(pattern);
    });
  };

  return (
    range(0, Infinity)
      .filter((i) => {
        const hash = hashFunction(`${salt}${String(i)}`);
        const tripletMatch = hash.match(/(.)\1\1/);
        if (tripletMatch == null) return false;

        const [, repeatedCharacter] = tripletMatch;
        return checkNext1000HashesForPattern(
          i + 1,
          repeatedCharacter.repeat(5),
        );
      })
      .drop(63)
      .take(1)
      .next().value ?? throw_()
  );
};

export const part1 = (input: string) => {
  return solve(input.trim(), memoize(md5));
};

export const part2 = (input: string) => {
  return solve(
    input.trim(),
    memoize((input) => {
      let hash = input;
      for (const _ of range(1, 2017)) {
        hash = md5(hash);
      }
      return hash;
    }),
  );
};

await run(import.meta, { part1, part2 });
