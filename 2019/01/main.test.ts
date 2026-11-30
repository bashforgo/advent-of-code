import { getAnswersFor, getInputFor } from "@utilities/solution.ts";
import { describe, expect, test } from "bun:test";
import {
  computeFuelRequirement,
  computeTotalFuelRequirement,
  part1,
  part2,
} from "./main.ts";

const { part1Answer, part2Answer } = await getAnswersFor<
  typeof import("./main.ts")
>(import.meta);

describe("computeFuelRequirement", () => {
  test("12", () => {
    expect(computeFuelRequirement(12)).toBe(2);
  });
  test("14", () => {
    expect(computeFuelRequirement(14)).toBe(2);
  });
  test("1969", () => {
    expect(computeFuelRequirement(1969)).toBe(654);
  });
  test("100756", () => {
    expect(computeFuelRequirement(100756)).toBe(33583);
  });
});

describe("part1", () => {
  test("input", async () => {
    expect(part1(await getInputFor(import.meta))).toBe(part1Answer);
  });
});

describe("computeTotalFuelRequirement", () => {
  test("14", () => {
    expect(computeTotalFuelRequirement(14)).toBe(2);
  });
  test("1969", () => {
    expect(computeTotalFuelRequirement(1969)).toBe(966);
  });
  test("100756", () => {
    expect(computeTotalFuelRequirement(100756)).toBe(50346);
  });
});

describe("part2", () => {
  test("input", async () => {
    expect(part2(await getInputFor(import.meta))).toBe(part2Answer);
  });
});
