import { fetchAdventOfCode } from "@utilities/fetchAdventOfCode.ts";
import { getInput } from "@utilities/getInput.ts";
import type { Solution } from "@utilities/solution.ts";
import { DOMParser } from "linkedom";
import TurndownService from "turndown";

const [year, day, level, answerArg] = Bun.argv.slice(2) as (
  string | undefined
)[];
if (year == null || day == null || (level !== "1" && level !== "2")) {
  const message = `\
Usage:
  $ submit <year> <day> <level> [answer]

Without an answer, it is computed by ./<year>/<day>/main.ts, and when it is
accepted, it is recorded in .answers/<year>/<day>.ts for the tests.
`;
  throw new Error(message);
}

const paddedDay = day.padStart(2, "0");

const computeAnswer = async (): Promise<unknown> => {
  const path = `../../${year}/${paddedDay}/main.ts`;
  const solution = (await import(path)) as Solution;
  const part = solution[`part${level}`];
  if (part == null) throw new Error(`${path} has no part${level}`);
  return await part(await getInput(Number(year), Number(day)));
};

const toLiteral = (value: unknown): string | undefined => {
  switch (typeof value) {
    case "number":
      return Number.isFinite(value) ? String(value) : undefined;
    case "bigint":
      return `${String(value)}n`;
    case "string":
      return JSON.stringify(value);
    default:
      return undefined;
  }
};

const isManual = answerArg != null && answerArg !== "";
const computed = isManual ? undefined : await computeAnswer();
const literal = toLiteral(computed);
if (!isManual && literal == null) {
  throw new Error(`Not submitting: part${level} returned ${String(computed)}`);
}
const answer = isManual ? answerArg : String(computed);
console.log(`Submitting ${answer}\n`);

const turndownService = new TurndownService({ codeBlockStyle: "fenced" });

const taskResponse = await fetchAdventOfCode(
  `/${year}/day/${day}/answer`,
  (r) => {
    r.method = "POST";
    r.headers.set("Content-Type", "application/x-www-form-urlencoded");
    r.body = new URLSearchParams({ level, answer });
  },
);
const taskHtml = await taskResponse.text();

const taskDocument = new DOMParser().parseFromString(taskHtml, "text/html");
const articles = taskDocument.querySelectorAll("article") as Iterable<{
  outerHTML: string;
}>;
const articlesHtml = Array.from(articles)
  .map((article) => article.outerHTML)
  .join("\n");

const taskMarkdown = turndownService.turndown(articlesHtml);

console.log(taskMarkdown);

const recordAnswer = async () => {
  const path = `./.answers/${year}/${paddedDay}.ts`;
  const name = `part${level}Answer`;
  const file = Bun.file(path);
  const existing = (await file.exists()) ? await file.text() : "";
  if (new RegExp(`\\b${name}\\b`).test(existing)) return;
  await Bun.write(
    path,
    `${existing}export const ${name} = ${String(literal)};\n`,
  );
  console.log(`\nRecorded ${name} in ${path}`);
};

if (/That.s the right answer/.test(taskMarkdown)) {
  if (isManual) {
    console.log("\nNot recorded in .answers (answer given manually).");
  } else {
    await recordAnswer();
  }
}
