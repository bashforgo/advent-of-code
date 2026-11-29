import { describe, expect, test } from "bun:test";
import { getAnswersFor, getInputFor } from "@utilities/solution.ts";
import { createCircuit, part1, part2 } from "./main.ts";

const { part1Answer, part2Answer } = await getAnswersFor<
  typeof import("./main.ts")
>(import.meta);

const example = `\
123 -> x
456 -> y
x AND y -> d
x OR y -> e
x LSHIFT 2 -> f
y RSHIFT 2 -> g
NOT x -> h
NOT y -> i
`;

describe("part1", () => {
  test("example", () => {
    const { getWireValue } = createCircuit(example);
    expect(getWireValue("d")).toBe(72);
    expect(getWireValue("e")).toBe(507);
    expect(getWireValue("f")).toBe(492);
    expect(getWireValue("g")).toBe(114);
    expect(getWireValue("x")).toBe(123);
    expect(getWireValue("y")).toBe(456);
  });
  test("input", async () => {
    expect(part1(await getInputFor(import.meta))).toBe(part1Answer);
  });
});

describe("part2", () => {
  test("input", async () => {
    expect(part2(await getInputFor(import.meta))).toBe(part2Answer);
  });
});
