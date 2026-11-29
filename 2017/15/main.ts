import { sumOf } from "@std/collections";
import { run } from "@utilities/solution.ts";

const parseInitialValues = (input: string) => {
  const [configForA, configForB] = input.trim().split("\n");
  const initialValueForA = Number(configForA.slice(24));
  const initialValueForB = Number(configForB.slice(24));
  return { initialValueForA, initialValueForB };
};

const getLeastSignificant16Bits = (value: number) => value & 0xffff;

function* zip<T, U>(a: Iterable<T>, b: Iterable<U>) {
  const aIterator = Iterator.from(a);
  const bIterator = Iterator.from(b);
  while (true) {
    const a = aIterator.next();
    const b = bIterator.next();
    if (a.done || b.done) {
      break;
    }
    yield [a.value, b.value] as [T, U];
  }
}

export const part1 = (input: string) => {
  const { initialValueForA, initialValueForB } = parseInitialValues(input);

  function* getGenerator(magicValue: number, initialValue: number) {
    let value = initialValue;
    while (true) {
      value = (value * magicValue) % 2147483647;
      yield value;
    }
  }

  const A = getGenerator(16_807, initialValueForA);
  const B = getGenerator(48_271, initialValueForB);

  return sumOf(zip(A, B).take(40_000_000), ([a, b]) =>
    getLeastSignificant16Bits(a) === getLeastSignificant16Bits(b) ? 1 : 0,
  );
};

export const part2 = (input: string) => {
  const { initialValueForA, initialValueForB } = parseInitialValues(input);

  function* getGenerator(
    magicValue: number,
    filter: number,
    initialValue: number,
  ) {
    let value = initialValue;
    while (true) {
      value = (value * magicValue) % 2147483647;
      if (value % filter === 0) yield value;
    }
  }

  const A = getGenerator(16_807, 4, initialValueForA);
  const B = getGenerator(48_271, 8, initialValueForB);

  return sumOf(zip(A, B).take(5_000_000), ([a, b]) =>
    getLeastSignificant16Bits(a) === getLeastSignificant16Bits(b) ? 1 : 0,
  );
};

await run(import.meta, { part1, part2 });
