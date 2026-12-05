import { BinaryHeap } from "@std/data-structures";
import { throw_ } from "@utilities/throw.ts";
import { ObjectMap } from "./ObjectMap.ts";
import { ObjectSet } from "./ObjectSet.ts";
import { PreviousMap } from "./paths.ts";

export type GetNeighbors<T> = (node: T) => Iterable<T>;
export type GetWeight<T> = (a: T, b: T) => number;

export const dijkstras = <T>(
  start: T,
  getNeighbors: GetNeighbors<T>,
  getWeight: GetWeight<T>,
) => {
  const distances = new ObjectMap<T, number>();
  const previous = new ObjectMap() satisfies PreviousMap<T>;
  const visited = new ObjectSet<T>();

  distances.set(start, 0);
  previous.set(start, new ObjectSet());

  const getDistance = (node: T) => distances.get(node) ?? Infinity;
  const queue = new BinaryHeap<T>((a, b) => getDistance(a) - getDistance(b));
  queue.push(start);

  while (!queue.isEmpty()) {
    const current = queue.pop() ?? throw_();

    if (visited.has(current)) continue;
    visited.add(current);

    for (const neighbor of getNeighbors(current)) {
      const distance = getDistance(current) + getWeight(current, neighbor);
      const previousDistance = getDistance(neighbor);

      if (distance < previousDistance) {
        distances.set(neighbor, distance);
        previous.set(neighbor, ObjectSet.from([current]));
        queue.push(neighbor);
      } else if (distance === previousDistance) {
        previous.get(neighbor)?.add(current);
      }
    }
  }

  return { distances, previous };
};
