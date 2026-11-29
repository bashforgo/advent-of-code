import { DOMParser } from "linkedom";
import { fetchAdventOfCode } from "@utilities/fetchAdventOfCode.ts";
import { getInput } from "@utilities/getInput.ts";
import type { Solution } from "@utilities/solution.ts";
import TurndownService from "turndown";

const [year, day, level, answerArg] = Bun.argv.slice(2) as (
  string | undefined
)[];
if (year == null || day == null || (level !== "1" && level !== "2")) {
  const message = `\
Usage:
  $ submit <year> <day> <level> [answer]

Without an answer, it is computed by ./<year>/<day>/main.ts.
`;
  throw new Error(message);
}

const computeAnswer = async () => {
  const path = `../../${year}/${day.padStart(2, "0")}/main.ts`;
  const solution = (await import(path)) as Solution;
  const part = solution[`part${level}`];
  if (part == null) throw new Error(`${path} has no part${level}`);
  return String(await part(await getInput(Number(year), Number(day))));
};

const answer = answerArg ?? (await computeAnswer());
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
// linkedom's typings return `unknown` elements.
const articles = taskDocument.querySelectorAll("article") as Iterable<{
  outerHTML: string;
}>;
const articlesHtml = Array.from(articles)
  .map((article) => article.outerHTML)
  .join("\n");

const taskMarkdown = turndownService.turndown(articlesHtml);

console.log(taskMarkdown);
