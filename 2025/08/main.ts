import { parse } from "@std/csv";
import { ascend, BinaryHeap, descend } from "@std/data-structures";
import { pickN } from "@utilities/pickN.ts";
import { productOf } from "@utilities/productOf.ts";
import { range } from "@utilities/range.ts";
import { run } from "@utilities/solution.ts";
import { throw_ } from "@utilities/throw.ts";

interface Point3D {
  readonly x: number;
  readonly y: number;
  readonly z: number;
}

interface DistanceBetweenPoints {
  readonly a: Point3D;
  readonly b: Point3D;
  readonly distance: number;
}

const parseJunctionBoxes = (input: string): Point3D[] => {
  const table = parse(input.trim());

  return table.map(([x, y, z]) => ({
    x: Number(x),
    y: Number(y),
    z: Number(z),
  }));
};

const computeDistance = (a: Point3D, b: Point3D): number => {
  return Math.sqrt((a.x - b.x) ** 2 + (a.y - b.y) ** 2 + (a.z - b.z) ** 2);
};

const computeDistances = (junctionBoxes: Point3D[]) => {
  const distances = new BinaryHeap<DistanceBetweenPoints>((a, b) =>
    ascend(a.distance, b.distance),
  );
  for (const [a, b] of pickN(junctionBoxes, 2)) {
    distances.push({ a, b, distance: computeDistance(a, b) });
  }
  return distances;
};

interface Options {
  numberOfConnectionsToMake?: number;
}

export const part1 = (
  input: string,
  { numberOfConnectionsToMake = 1000 }: Options = {},
) => {
  const junctionBoxes = parseJunctionBoxes(input);
  const distances = computeDistances(junctionBoxes);

  const circuits = new Map(junctionBoxes.map((box) => [box, new Set([box])]));
  for (const _ of range(1, numberOfConnectionsToMake)) {
    const { a, b } = distances.pop() ?? throw_();

    const circuitA = circuits.get(a) ?? throw_();
    const circuitB = circuits.get(b) ?? throw_();

    if (circuitA === circuitB) continue;

    const mergedCircuit = circuitA.union(circuitB);
    for (const box of mergedCircuit) {
      circuits.set(box, mergedCircuit);
    }
  }

  const uniqueCircuits = new Set(circuits.values().filter((c) => c.size > 1));
  const uniqueCircuitsSortedBySize = Array.from(uniqueCircuits).sort((a, b) =>
    descend(a.size, b.size),
  );
  return productOf(uniqueCircuitsSortedBySize.values().take(3), (c) => c.size);
};

export const part2 = (input: string) => {
  const junctionBoxes = parseJunctionBoxes(input);
  const distances = computeDistances(junctionBoxes);

  const circuits = new Map(junctionBoxes.map((box) => [box, new Set([box])]));
  const uniqueCircuits = new Set(circuits.values());
  while (true) {
    const { a, b } = distances.pop() ?? throw_();

    const circuitA = circuits.get(a) ?? throw_();
    const circuitB = circuits.get(b) ?? throw_();

    if (circuitA === circuitB) continue;

    const mergedCircuit = circuitA.union(circuitB);
    for (const box of mergedCircuit) {
      circuits.set(box, mergedCircuit);
    }

    uniqueCircuits.delete(circuitA);
    uniqueCircuits.delete(circuitB);
    uniqueCircuits.add(mergedCircuit);

    if (uniqueCircuits.size === 1) {
      return a.x * b.x;
    }
  }
};

await run(import.meta, { part1, part2 });
