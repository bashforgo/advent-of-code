# Advent of Code

This repository contains my solutions to the [Advent of Code](https://adventofcode.com/) challenges.

## Setup

Requires [Bun](https://bun.sh). Put your session cookie in `.env` as `ADVENT_OF_CODE_SESSION=...` (Bun loads it automatically).

```sh
bun install
```

## How to run

```sh
bun ./<year>/<day>/main.ts
```

## Tests

```sh
bun test                         # utilities/**/*.test.ts
bun test ./<year>/<day>/main.ts  # inline tests in a solution
```

Solutions use `test` from `@utilities/test.ts`, which is a no-op unless run under `bun test`.

## Checks

```sh
bun check      # type check
bun run lint   # lint (ESLint + typescript-eslint strict type-checked)
bun fmt        # format (Prettier-style, respects .editorconfig)
```

## Scripts

### `getTask`

Download and save the task as markdown for the given year and day. Outputs the path to the saved file.

```sh
bun run getTask <year> <day>
```

### `submit`

Submit the solution for the given year and day.

```sh
bun run submit <year> <day> <level> <answer>
```
