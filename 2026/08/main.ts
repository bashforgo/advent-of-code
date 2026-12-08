import { unreachable } from "@std/assert";
import { range } from "@utilities/range.ts";
import { run } from "@utilities/solution.ts";
import { throw_ } from "@utilities/throw.ts";

const INDEXING_OFFSET = -1;

const parseInput = (input: string) => {
  const trimmed = input.trim();

  const SEED_REGEXP = /^Seed: ([a-z]+)$/m;
  const [, seed] = trimmed.match(SEED_REGEXP) ?? throw_();

  const PASSWORD_START_REGEXP = /^Password start: (\d+)$/m;
  const [, passwordStart] = trimmed.match(PASSWORD_START_REGEXP) ?? throw_();

  const PASSWORD_LENGTH_REGEXP = /^Password length: (\d+)$/m;
  const [, passwordLength] = trimmed.match(PASSWORD_LENGTH_REGEXP) ?? throw_();

  return {
    seed,
    passwordStart: Number(passwordStart),
    passwordLength: Number(passwordLength),
  };
};

function* generatePasswords(seed: string) {
  let password = seed;
  yield password;

  for (const i of range(0, Infinity)) {
    const j = 2 * i + 1;
    const slice = password.slice(i, j);
    password += reverse(slice);
    yield password;
  }

  function reverse(s: string) {
    return s.split("").reverse().join("");
  }
}

export const part1 = (input: string) => {
  const INDEXING_OFFSET = -1;

  const { seed, passwordStart, passwordLength } = parseInput(input);
  const minPasswordLength = passwordStart + passwordLength + INDEXING_OFFSET;

  for (const generated of generatePasswords(seed)) {
    if (generated.length < minPasswordLength) continue;

    return generated.slice(passwordStart + INDEXING_OFFSET, minPasswordLength);
  }

  unreachable();
};

function triangle(length: number, index: number) {
  return length + (index * (index + 1)) / 2;
}

const computeTriangleAtIndex = (length: number, index: number) => {
  return Math.floor((Math.sqrt(1 + 8 * (index - length)) - 1) / 2);
};

const computeBackReferenceAtIndex = (length: number, index: number) => {
  if (index < length) return null;

  const i = computeTriangleAtIndex(length, index);
  const j = triangle(length, i);

  return 2 * i + (j - index);
};

const resolveCharAtIndex = (seed: string, index: number) => {
  for (;;) {
    const backReference = computeBackReferenceAtIndex(seed.length, index);
    if (backReference == null) return seed[index];
    index = backReference;
  }
};

export const part2 = (input: string) => {
  const PROTOCOL_UPDATE = 100_000_000_000_000;

  const { seed, passwordStart, passwordLength } = parseInput(input);

  const start = passwordStart + INDEXING_OFFSET + PROTOCOL_UPDATE;
  const password = range(start, start + passwordLength - 1)
    .map((index) => resolveCharAtIndex(seed, index))
    .toArray()
    .join("");

  return password;
};

await run(import.meta, { part1, part2 });
