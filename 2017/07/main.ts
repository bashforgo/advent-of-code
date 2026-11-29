import { memoize } from "@std/cache";
import { associateBy, sumOf } from "@std/collections";
import { descend } from "@std/data-structures";
import { run } from "@utilities/solution.ts";
import { throw_ } from "@utilities/throw.ts";

interface Program {
  name: string;
  weight: number;
  children: string[];
}

const parsePrograms = (input: string): Program[] => {
  const lines = input.trim().split("\n");
  return lines.map((line) => {
    const match =
      line.match(/(?<name>\w+) \((?<weight>\d+)\)(?: -> (?<children>.+))?/) ??
      throw_();
    return {
      name: (match.groups ?? throw_()).name,
      weight: Number((match.groups ?? throw_()).weight),
      children: (match.groups ?? throw_()).children
        ? (match.groups ?? throw_()).children.split(", ")
        : [],
    };
  });
};

export const part1 = (input: string) => {
  const programs = parsePrograms(input);
  const programNames = new Set(programs.map((p) => p.name));
  for (const program of programs) {
    for (const child of program.children) {
      programNames.delete(child);
    }
  }
  const [root] = programNames;
  return root;
};

export const part2 = (input: string) => {
  const programs = parsePrograms(input);

  const programsByName = associateBy(programs, (p) => p.name);

  const computeWeight = memoize((name: string): number => {
    const program = programsByName[name];
    return program.weight + sumOf(program.children, (p) => computeWeight(p));
  });

  const parents = new Map(
    programs.flatMap((parent) =>
      parent.children.map((child) => [child, parent.name]),
    ),
  );

  const computeLevel = memoize((name: string): number => {
    if (!parents.has(name)) return 0;
    return 1 + computeLevel(parents.get(name) ?? throw_());
  });

  const isBalanced = (name: string): boolean => {
    const program = programsByName[name];
    if (program.children.length === 0) return true;
    const weights = new Set(program.children.map((p) => computeWeight(p)));
    return weights.size === 1;
  };

  const programsSortedByLevel = programs.toSorted((a, b) =>
    descend(computeLevel(a.name), computeLevel(b.name)),
  );
  for (const program of programsSortedByLevel) {
    if (isBalanced(program.name)) continue;

    const weightsByProgram = Map.groupBy(program.children, (p) =>
      computeWeight(p),
    );

    const [outlierWeight, [outlierProgram]] =
      weightsByProgram.entries().find(([_, v]) => v.length === 1) ?? throw_();
    const [correctWeight] =
      weightsByProgram.entries().find(([_, v]) => v.length > 1) ?? throw_();

    const diff = correctWeight - outlierWeight;
    return programsByName[outlierProgram].weight + diff;
  }
};

await run(import.meta, { part1, part2 });
