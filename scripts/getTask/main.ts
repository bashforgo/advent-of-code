import { fetchAdventOfCode } from "@utilities/fetchAdventOfCode.ts";
import { DOMParser } from "linkedom";
import TurndownService from "turndown";

const [year, day] = Bun.argv.slice(2);
if (year == null || day == null) {
  const message = `\
Usage:
  $ getTask <year> <day>
`;
  throw new Error(message);
}

const turndownService = new TurndownService({ codeBlockStyle: "fenced" });
turndownService.keep((node: { hasAttribute(name: string): boolean }) =>
  node.hasAttribute("title"),
);

const taskResponse = await fetchAdventOfCode(`/${year}/day/${day}`);
const taskHtml = await taskResponse.text();

const taskDocument = new DOMParser().parseFromString(taskHtml, "text/html");
// linkedom's typings return `unknown` elements.
const articles = taskDocument.querySelectorAll("article") as Iterable<{
  outerHTML: string;
}>;
const articlesHtml = Array.from(articles)
  .map((article) => article.outerHTML)
  .join("\n");

const easterEggHighlightStyle = `\
<style>[title] { text-decoration: underline dotted; }</style>
`;
const taskMarkdown = `\
${easterEggHighlightStyle}
${turndownService.turndown(articlesHtml)}`;

const dayWithLeadingZero = day.padStart(2, "0");
const path = `./${year}/${dayWithLeadingZero}/task.md`;
await Bun.write(path, taskMarkdown);

console.log(path);
