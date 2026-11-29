import { range } from "@utilities/range.ts";
import { run } from "@utilities/solution.ts";
import { throw_ } from "@utilities/throw.ts";

interface Disc {
  readonly index: number;
  readonly numberOfPositions: number;
  readonly initialPosition: number;
}

const parseDiscs = (input: string) => {
  const lines = input.trim().split("\n");
  return lines.map((line) => {
    const [, index, numberOfPositions, initialPosition] =
      line.match(
        /Disc #(\d+) has (\d+) positions; at time=0, it is at position (\d+)\./,
      ) ?? throw_();
    return {
      index: Number(index),
      numberOfPositions: Number(numberOfPositions),
      initialPosition: Number(initialPosition),
    } satisfies Disc;
  });
};

const getPositionAtTime = (
  { numberOfPositions, initialPosition }: Disc,
  time: number,
) => {
  return (initialPosition + time) % numberOfPositions;
};

const canPassDiscIfDroppedAtTime = (disc: Disc, time: number) => {
  return getPositionAtTime(disc, time + disc.index) === 0;
};

export const part1 = (input: string) => {
  const [firstDisc, ...restOfDiscs] = parseDiscs(input);
  const firstTimeFirstDiscCanBePassed =
    firstDisc.numberOfPositions - firstDisc.initialPosition - 1;
  for (const time of range(
    firstTimeFirstDiscCanBePassed,
    Infinity,
    firstDisc.numberOfPositions,
  )) {
    if (restOfDiscs.every((disc) => canPassDiscIfDroppedAtTime(disc, time))) {
      return time;
    }
  }
};

export const part2 = (input: string) => {
  const discs = parseDiscs(input);
  const secondToLastDisc = discs.at(-1) ?? throw_();
  const [firstDisc, ...restOfDiscs] = discs.concat({
    index: secondToLastDisc.index + 1,
    numberOfPositions: 11,
    initialPosition: 0,
  });

  const firstTimeFirstDiscCanBePassed =
    firstDisc.numberOfPositions - firstDisc.initialPosition - 1;
  for (const time of range(
    firstTimeFirstDiscCanBePassed,
    Infinity,
    firstDisc.numberOfPositions,
  )) {
    if (restOfDiscs.every((disc) => canPassDiscIfDroppedAtTime(disc, time))) {
      return time;
    }
  }
};

await run(import.meta, { part1, part2 });
