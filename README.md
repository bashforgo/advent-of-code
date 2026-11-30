# Advent of Code

This repository contains my solutions to the [Advent of Code](https://adventofcode.com/) challenges.

## Setup

Requires [Bun](https://bun.sh). Put your session cookie in `.env` as `ADVENT_OF_CODE_SESSION=...` (Bun loads it automatically).

```sh
bun install
```

## Solutions

Each `<year>/<day>/main.ts` exports its parts:

```ts
export const part1 = (input: string, { steps = 100 }: Options = {}) => …;
export const part2 = (input: string) => …;

await run(import.meta, { part1, part2 });
```

Parts take the raw input and return the answer. The options object holds parameters that differ between the examples and the real puzzle; its defaults are the real puzzle's values.

## How to run

```sh
bun ./<year>/<day>/main.ts       # both parts
bun ./<year>/<day>/main.ts 2     # only part 2
```

Answers go to stdout, timings to stderr.

## Tests

Each solution has a `main.test.ts` with the examples, and checks the real input against the answers in `.answers/<year>/<day>.ts` (`@answers/*`, loaded via `getAnswersFor(import.meta, …)`):

```ts
export const part1Answer = 814;
export const part2Answer = 924;
```

Advent of Code asks not to publish inputs or answers, so `.answers/` is a separate private repo, gitignored here like the inputs in `.cache/`.

```sh
bun test                         # everything (slow)
bun test ./<year>/<day>          # one day
bun test ./<year>                # one year
```

## Checks

```sh
bun check      # type check
bun run lint   # lint (ESLint + typescript-eslint strict type-checked)
bun fmt        # format (Prettier-style, respects .editorconfig)
```

## Scripts

### `startDay`

Scaffold `<year>/<day>/main.ts`, `main.test.ts` and `.answers/<year>/<day>.ts` (existing files are kept) and fetch the input. Outputs the paths of `main.ts` and `main.test.ts`, so it composes with `getTask`:

```sh
code -r $(bun run --silent getTask <year> <day>) $(bun run --silent startDay <year> <day>)
```

### `getTask`

Download and save the task as markdown for the given year and day. Outputs the path to the saved file.

```sh
bun run getTask <year> <day>
```

### `submit`

Submit the answer for the given year, day and level (part). Without an answer, it is computed by the solution, and when it is accepted, it is recorded in `.answers/<year>/<day>.ts`.

```sh
bun run submit <year> <day> <level> [answer]
```
