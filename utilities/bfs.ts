import { Deque } from "@std/data-structures";
import { throw_ } from "@utilities/throw.ts";
import { ObjectMap } from "./ObjectMap.ts";
import { ObjectSet } from "./ObjectSet.ts";
import { PreviousMap } from "./paths.ts";

export type GetNeighbors<T> = (node: T) => Iterable<T>;

export const bfs = <T>(start: T, getNeighbors: GetNeighbors<T>) => {
  const previous = new ObjectMap() satisfies PreviousMap<T>;
  const visited = new ObjectSet<T>();

  previous.set(start, new ObjectSet());

  const queue = new Deque<T>([start]);

  while (!queue.isEmpty()) {
    const current = queue.popFront() ?? throw_();

    if (visited.has(current)) continue;
    visited.add(current);

    for (const neighbor of getNeighbors(current)) {
      if (visited.has(neighbor)) continue;

      const previousSet = previous.get(neighbor) ?? new ObjectSet();
      previous.set(neighbor, previousSet.with(current));

      queue.pushBack(neighbor);
    }
  }

  return { previous };
};
