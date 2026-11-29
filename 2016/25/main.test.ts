import { describe, expect, test } from "bun:test";
import { getAnswersFor, getInputFor } from "@utilities/solution.ts";
import { part1 } from "./main.ts";

const { part1Answer } = await getAnswersFor<typeof import("./main.ts")>(
  import.meta,
);

describe("part1", () => {
  test("input", async () => {
    expect(part1(await getInputFor(import.meta))).toBe(part1Answer);
  });
});
