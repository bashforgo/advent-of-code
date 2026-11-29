import { run } from "@utilities/solution.ts";
import { throw_ } from "@utilities/throw.ts";

const parseConnections = (input: string) => {
  const lines = input.trim().split("\n");
  return new Map(
    lines.map((line) => {
      const [from, to] = line.split(" <-> ");
      return [Number(from), to.split(", ").map(Number)] as const;
    }),
  );
};

const getGroup = (connections: Map<number, number[]>, start: number) => {
  const open = new Set([start]);
  const closed = new Set<number>();

  while (open.size > 0) {
    const [current] = open;
    open.delete(current);
    closed.add(current);

    for (const connection of connections.get(current) ?? throw_()) {
      if (closed.has(connection)) continue;
      open.add(connection);
    }
  }

  return closed;
};

export const part1 = (input: string) => {
  const connections = parseConnections(input);
  const group = getGroup(connections, 0);
  return group.size;
};

export const part2 = (input: string) => {
  const connections = parseConnections(input);
  const open = new Set(connections.keys());
  let numberOfGroups = 0;
  while (open.size > 0) {
    const [start] = open;
    const group = getGroup(connections, start);
    for (const member of group) {
      open.delete(member);
    }
    numberOfGroups++;
  }
  return numberOfGroups;
};

await run(import.meta, { part1, part2 });
