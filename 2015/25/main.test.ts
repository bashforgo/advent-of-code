import { describe, expect, test } from "bun:test";
import { getAnswersFor, getInputFor } from "@utilities/solution.ts";
import { part1 } from "./main.ts";

const { part1Answer } = await getAnswersFor<typeof import("./main.ts")>(
  import.meta,
);

const example = `\
To continue, please consult the code grid in the manual.  Enter the code at row 4, column 2.
`;

describe("part1", () => {
  test("example", () => {
    expect(part1(example)).toBe(32451966);
  });
  test(
    "input",
    async () => {
      expect(part1(await getInputFor(import.meta))).toBe(part1Answer);
    },
    { timeout: 10_000 },
  );
});
