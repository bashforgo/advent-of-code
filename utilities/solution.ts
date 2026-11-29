import { getInput } from "@utilities/getInput.ts";

/**
 * A part takes the raw puzzle input and an optional options object. Options
 * hold the parameters that differ between the examples and the real puzzle
 * (grid sizes, step counts, …); their defaults are the real puzzle's values.
 */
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

/** Year and day of the solution in `<year>/<day>/`. */
export const getYearDay = (dir: string): [year: number, day: number] => {
  const match = /(\d{4})\/(\d{2})\/?$/.exec(dir);
  if (match == null) throw new Error(`Not a solution directory: ${dir}`);
  return [Number(match[1]), Number(match[2])];
};

/** The puzzle input for the solution in `meta.dir`. */
export const getInputFor = (meta: ImportMeta): Promise<string> =>
  getInput(...getYearDay(meta.dir));

export type Answers<S extends Solution> = {
  [K in keyof S & PartName as `${K}Answer`]: Awaited<
    ReturnType<NonNullable<S[K]>>
  >;
};

/**
 * The answers for the solution in `meta.dir`, from `@answers/<year>/<day>.ts`
 * (`.answers/` is a separate private repo; Advent of Code asks not to publish
 * answers). `S` (the solution module's type) types the answers.
 *
 * ```ts
 * const { part1Answer, part2Answer } =
 *   await getAnswersFor<typeof import("./main.ts")>(import.meta);
 * ```
 */
export const getAnswersFor = async <S extends Solution>(
  meta: ImportMeta,
): Promise<Answers<S>> => {
  const [year, day] = getYearDay(meta.dir);
  const path = `@answers/${String(year)}/${String(day).padStart(2, "0")}.ts`;
  return (await import(path)) as Answers<S>;
};

/**
 * When the calling module is the entry point, solves the puzzle input and
 * prints the answers; otherwise does nothing.
 *
 * ```ts
 * export const part1 = (input: string) => …;
 * export const part2 = (input: string) => …;
 *
 * await run(import.meta, { part1, part2 });
 * ```
 *
 * `bun ./<year>/<day>/main.ts [1|2]` runs both parts or only the given one.
 */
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
