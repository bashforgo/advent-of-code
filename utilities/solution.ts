import { getInput } from "@utilities/getInput.ts";

export type Part<Options extends object = never> = (
  input: string,
  options?: Options,
) => unknown;

export interface Solution {
  part1: Part;
  part2?: Part;
}

export const parts = ["part1", "part2"] as const;
export type PartName = (typeof parts)[number];

export const getYearDay = (dir: string): [year: number, day: number] => {
  const match = /(\d{4})\/(\d{2})\/?$/.exec(dir);
  if (match == null) throw new Error(`Not a solution directory: ${dir}`);
  return [Number(match[1]), Number(match[2])];
};

export const getInputFor = (meta: ImportMeta): Promise<string> =>
  getInput(...getYearDay(meta.dir));

export type Answers<S extends Solution> = {
  [K in keyof S & PartName as `${K}Answer`]: Awaited<
    ReturnType<NonNullable<S[K]>>
  >;
};
export const getAnswersFor = async <S extends Solution>(
  meta: ImportMeta,
): Promise<Answers<S>> => {
  const [year, day] = getYearDay(meta.dir);
  const path = `@answers/${String(year)}/${String(day).padStart(2, "0")}.ts`;
  return (await import(path)) as Answers<S>;
};

export const run = async (
  meta: ImportMeta,
  solution: Solution,
): Promise<void> => {
  if (!meta.main) return;

  const [partArg] = Bun.argv.slice(2) as (string | undefined)[];
  const selected =
    partArg == null ? parts : parts.filter((p) => p === `part${partArg}`);
  if (selected.length === 0)
    throw new Error(`Unknown part: ${String(partArg)}`);

  const input = await getInputFor(meta);
  for (const name of selected) {
    const part = solution[name];
    if (part == null) continue;
    const start = Bun.nanoseconds();
    const answer: unknown = await part(input);
    const ms = (Bun.nanoseconds() - start) / 1e6;
    console.log(String(answer));
    console.error(`\x1b[2m${name}: ${ms.toFixed(1)} ms\x1b[0m`);
  }
};
