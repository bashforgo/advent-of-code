import { unreachable } from "@std/assert";
import { maxOf } from "@std/collections";
import { ascend, BinaryHeap } from "@std/data-structures";
import { ObjectMap } from "@utilities/ObjectMap.ts";
import { range } from "@utilities/range.ts";
import { run } from "@utilities/solution.ts";
import { throw_ } from "@utilities/throw.ts";

const parseDependencies = (input: string) => {
  const dependencies = input
    .trim()
    .split("\n")
    .map((line) => {
      const [, dependency, step] =
        line.match(/Step (\w) must be finished before step (\w) can begin./) ??
        unreachable();
      return { dependency, step };
    });

  // incoming edges by node
  const initialGraph = ObjectMap.groupBy(dependencies, ({ step }) => step).map(
    (dependencies) =>
      new Set(
        dependencies.map(({ dependency }) => dependency),
      ) as ReadonlySet<string>,
  );

  const steps = new Set(
    dependencies.flatMap(({ dependency, step }) => [dependency, step]),
  );

  return { initialGraph, steps };
};

type Dependencies = ReturnType<typeof parseDependencies>;

const kahnsAlgorithm = ({ initialGraph, steps }: Dependencies) => {
  const graph = initialGraph.map((edges) => new Set(edges));
  const initialS = steps.difference(new Set(graph.keys()));

  const L: string[] = [];
  const S = new BinaryHeap<string>(ascend);
  S.push(...initialS);

  while (!S.isEmpty()) {
    const n = S.pop() ?? throw_();
    L.push(n);

    for (const [m, edges] of graph) {
      if (!edges.has(n)) continue;
      edges.delete(n);
      if (edges.size === 0) {
        S.push(m);
        graph.delete(m);
      }
    }
  }

  if (graph.size > 0) unreachable();
  return L;
};

export const part1 = (input: string) => {
  return kahnsAlgorithm(parseDependencies(input)).join("");
};

function* modifiedKahnsAlgorithm({ initialGraph, steps }: Dependencies) {
  const graph = initialGraph.map((edges) => new Set(edges));
  const initialS = steps.difference(new Set(graph.keys()));

  const S = new BinaryHeap<string>(ascend);
  S.push(...initialS);

  while (true) {
    const n = S.pop();

    yield n == null
      ? null
      : ([
          n,
          () => {
            for (const [m, edges] of graph) {
              if (!edges.has(n)) continue;
              edges.delete(n);
              if (edges.size === 0) {
                S.push(m);
                graph.delete(m);
              }
            }
          },
        ] as const);

    if (S.isEmpty() && graph.size === 0) return;
  }
}

const getTimeRequiredToCompleteStep = (step: string, baseTime: number) => {
  const charCodeOfA = "A".charCodeAt(0);
  return baseTime + step.charCodeAt(0) - charCodeOfA + 1;
};

interface Options {
  numberOfWorkers?: number;
  baseTime?: number;
}

export const part2 = (
  input: string,
  { numberOfWorkers = 5, baseTime = 60 }: Options = {},
) => {
  type Worker =
    | { busyUntil?: never; whenDone?: never }
    | { busyUntil: number; whenDone: () => void };

  const workers = range(1, numberOfWorkers)
    .map((): Worker => ({}))
    .toArray();
  const steps = modifiedKahnsAlgorithm(parseDependencies(input));

  for (const time of range(0, Infinity)) {
    for (const worker of workers) {
      if (worker.busyUntil === time) worker.whenDone();
    }

    for (const worker of workers) {
      if (worker.busyUntil != null) continue;
      const step = steps.next();
      if (step.done) return maxOf(workers, (worker) => worker.busyUntil ?? -1);
      if (step.value == null) continue;
      const [n, completeTask] = step.value;
      Object.assign(worker, {
        busyUntil: time + getTimeRequiredToCompleteStep(n, baseTime),
        whenDone: () => {
          completeTask();
          delete worker.busyUntil;
          delete worker.whenDone;
        },
      });
    }
  }
};

await run(import.meta, { part1, part2 });
