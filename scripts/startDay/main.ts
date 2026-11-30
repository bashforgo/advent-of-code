import { getInput } from "@utilities/getInput.ts";

const [year, day] = Bun.argv.slice(2) as (string | undefined)[];
if (year == null || day == null) {
  const message = `\
Usage:
  $ startDay <year> <day>

Scaffolds <year>/<day>/main.ts, main.test.ts and .answers/<year>/<day>.ts
(existing files are kept), fetches the input, and prints the paths of main.ts
and main.test.ts. Compose with getTask for the task:

  $ code -r $(bun run --silent getTask <year> <day>) $(bun run --silent startDay <year> <day>)
`;
  throw new Error(message);
}

const paddedDay = day.padStart(2, "0");
const dir = `./${year}/${paddedDay}`;

const mainTemplate = `\
import { run } from "@utilities/solution.ts";

const parseInput = (input: string) => {
  const lines = input.trim().split("\\n");
  return { lines };
};

export const part1 = (input: string) => {
  const { lines } = parseInput(input);
  return lines.length;
};

export const part2 = (input: string) => {
  const { lines } = parseInput(input);
  return lines.length;
};

await run(import.meta, { part1, part2 });
`;

const testTemplate = `\
import { describe, expect, test } from "bun:test";
import { getAnswersFor, getInputFor } from "@utilities/solution.ts";
import { part1, part2 } from "./main.ts";

const { part1Answer, part2Answer } =
  await getAnswersFor<typeof import("./main.ts")>(import.meta);

const example = \`\\
\`;

describe("part1", () => {
  test("example", () => {
    expect(part1(example)).toBe(0);
  });
  test("input", async () => {
    expect(part1(await getInputFor(import.meta))).toBe(part1Answer);
  });
});

describe("part2", () => {
  test("example", () => {
    expect(part2(example)).toBe(0);
  });
  test("input", async () => {
    expect(part2(await getInputFor(import.meta))).toBe(part2Answer);
  });
});
`;

const answersTemplate = `\
`;

const writeIfMissing = async (path: string, content: string) => {
  if (await Bun.file(path).exists()) return;
  await Bun.write(path, content);
};

await writeIfMissing(`${dir}/main.ts`, mainTemplate);
await writeIfMissing(`${dir}/main.test.ts`, testTemplate);
await writeIfMissing(`./.answers/${year}/${paddedDay}.ts`, answersTemplate);

await getInput(Number(year), Number(day));

console.log(`${dir}/main.ts\n${dir}/main.test.ts`);
