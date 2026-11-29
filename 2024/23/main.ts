import { maxBy } from "@std/collections";
import { identity } from "@utilities/identity.ts";
import { ObjectSet } from "@utilities/ObjectSet.ts";
import { run } from "@utilities/solution.ts";
import { throw_ } from "@utilities/throw.ts";

const parseNetwork = (input: string) => {
  const connections = input
    .trim()
    .split("\n")
    .map((line) => line.split("-") as [string, string]);

  const computersSet = new Set(connections.flatMap(identity));
  const connectionsSet = ObjectSet.from(
    connections.map((c) => c.toSorted() as [string, string]),
  );
  const neighborhood = new Map(
    computersSet.values().map((c) => [c, new Set<string>()]),
  );
  for (const [a, b] of connectionsSet) {
    (neighborhood.get(a) ?? throw_()).add(b);
    (neighborhood.get(b) ?? throw_()).add(a);
  }

  return { computersSet, connectionsSet, neighborhood };
};

export const part1 = (input: string) => {
  const { computersSet, connectionsSet, neighborhood } = parseNetwork(input);

  const computersThatStartWithT = ObjectSet.from(
    computersSet.values().filter((c) => c.startsWith("t")),
  );

  const triConnections = new ObjectSet<[string, string, string]>();
  for (const [a, b] of connectionsSet) {
    const aStartsWithT = computersThatStartWithT.has(a);
    const bStartsWithT = computersThatStartWithT.has(b);
    const hasComputerThatStartsWithT = aStartsWithT || bStartsWithT;
    if (!hasComputerThatStartsWithT) continue;

    for (const neighbor of neighborhood.get(a) ?? throw_()) {
      const isNeighborOfB = (neighborhood.get(b) ?? throw_()).has(neighbor);
      if (!isNeighborOfB) continue;

      triConnections.add([a, b, neighbor].sort() as [string, string, string]);
    }
  }

  return triConnections.size;
};

export const part2 = (input: string) => {
  const { computersSet, neighborhood } = parseNetwork(input);

  function* BronKerbosch(
    R: ReadonlySet<string>,
    P: ReadonlySet<string>,
    X: ReadonlySet<string>,
    N: (vertex: string) => ReadonlySet<string>,
  ): Generator<ReadonlySet<string>> {
    if (P.size === 0 && X.size === 0) {
      yield R;
    }

    for (const vertex of P) {
      const vertexSet = new Set([vertex]);

      yield* BronKerbosch(
        R.union(vertexSet),
        P.intersection(N(vertex)),
        X.intersection(N(vertex)),
        N,
      );

      P = P.difference(vertexSet);
      X = X.union(vertexSet);
    }
  }

  const cliques = BronKerbosch(
    new Set(),
    computersSet,
    new Set(),
    (vertex) => neighborhood.get(vertex) ?? throw_(),
  );
  const maximumClique = maxBy(cliques, (clique) => clique.size) ?? throw_();
  return Array.from(maximumClique).sort().join(",");
};

await run(import.meta, { part1, part2 });
