import { minOf, sumOf } from "@std/collections";
import { identity } from "@utilities/identity.ts";
import { run } from "@utilities/solution.ts";
import { throw_ } from "@utilities/throw.ts";

const parsePackages = (input: string) => {
  const lines = input.trim().split("\n");
  return lines.map(Number).sort((a, b) => b - a);
};

function* pickPackages(
  packages: number[],
  target: number,
): Generator<[picked: number[], rest: number[]]> {
  for (const [i, package_] of packages.entries()) {
    if (package_ === target) {
      yield [[package_], packages.toSpliced(i, 1)];
    } else if (package_ < target) {
      const prefix = packages.slice(0, i);
      const suffix = packages.slice(i + 1);
      for (const [picked, rest] of pickPackages(suffix, target - package_)) {
        yield [
          [package_, ...picked],
          [...prefix, ...rest],
        ];
      }
    }
  }
}

export const part1 = (input: string) => {
  const packages = parsePackages(input);
  const totalWeight = sumOf(packages, identity);
  const target = totalWeight / 3;

  const arrangementForPassengerCompartment = [
    ...pickPackages(packages, target),
  ];
  const arrangementsByLegRoom = Map.groupBy(
    arrangementForPassengerCompartment,
    ([picked]) => picked.length,
  );
  const bestLegRoomKeys = [...arrangementsByLegRoom.keys()].sort(
    (a, b) => a - b,
  );
  for (const legRoom of bestLegRoomKeys) {
    const validArrangements = (
      arrangementsByLegRoom.get(legRoom) ?? throw_()
    ).filter(([picked, rest]) => isValidPassengerCompartmentPick(picked, rest));
    if (validArrangements.length <= 0) continue;
    const bestArrangementQuantumEntanglement = minOf(
      validArrangements,
      ([picked]) => picked.reduce((a, b) => a * b),
    );
    return bestArrangementQuantumEntanglement;
  }

  function isValidPassengerCompartmentPick(pick: number[], rest: number[]) {
    const someArrangementForOtherCompartments = pickPackages(rest, target);
    return someArrangementForOtherCompartments.some(
      ([left, right]) =>
        pick.length <= left.length && pick.length <= right.length,
    );
  }
};

export const part2 = (input: string) => {
  const packages = parsePackages(input);
  const totalWeight = sumOf(packages, identity);
  const target = totalWeight / 4;

  const arrangementForPassengerCompartment = [
    ...pickPackages(packages, target),
  ];
  const arrangementsByLegRoom = Map.groupBy(
    arrangementForPassengerCompartment,
    ([picked]) => picked.length,
  );
  const bestLegRoomKeys = [...arrangementsByLegRoom.keys()].sort(
    (a, b) => a - b,
  );

  for (const legRoom of bestLegRoomKeys) {
    const validArrangements = (
      arrangementsByLegRoom.get(legRoom) ?? throw_()
    ).filter(([picked, rest]) => isValidPassengerCompartmentPick(picked, rest));
    if (validArrangements.length <= 0) continue;
    const bestArrangementQuantumEntanglement = minOf(
      validArrangements,
      ([picked]) => picked.reduce((a, b) => a * b),
    );
    return bestArrangementQuantumEntanglement;
  }

  function isValidPassengerCompartmentPick(
    passenger: number[],
    restOfPassenger: number[],
  ) {
    for (const [left, restOfLeft] of pickPackages(restOfPassenger, target)) {
      for (const [right, trunk] of pickPackages(restOfLeft, target)) {
        if (left.length < passenger.length) continue;
        if (right.length < passenger.length) continue;
        if (trunk.length < passenger.length) continue;
        return true;
      }
    }
    return false;
  }
};

await run(import.meta, { part1, part2 });
