import { memoize } from "@std/cache";
import { sumOf } from "@std/collections";
import { ObjectMap } from "./ObjectMap.ts";
import { ObjectSet } from "./ObjectSet.ts";
import { identity } from "./identity.ts";

export type PreviousMap<T> = ObjectMap<T, ObjectSet<T>>;

export const getPath = <T>(end: T, previous: PreviousMap<T>) => {
  return getPaths(end, previous).next().value ?? [];
};

export function* getPaths<T>(end: T, previous: PreviousMap<T>) {
  yield* inner(end, []);
  return;

  function* inner(current: T, path: T[]): Generator<T[]> {
    path.unshift(current);

    const previousNodes = previous.get(current);
    if (previousNodes == null) return;
    if (previousNodes.size === 0) yield path;
    for (const previousNode of previousNodes) {
      yield* inner(previousNode, [...path]);
    }
  }
}

export function getNumberOfPaths<T>(end: T, previous: PreviousMap<T>): number {
  const inner = (end: T): number => {
    const previousNodes = previous.get(end);
    if (previousNodes == null) return 0;
    if (previousNodes.size === 0) return 1;
    return sumOf(previousNodes, (node) => memoized(node));
  };
  const memoized = memoize<typeof inner, T, ObjectMap<T, number>>(inner, {
    cache: new ObjectMap(),
    getKey: identity,
  });
  return memoized(end);
}
