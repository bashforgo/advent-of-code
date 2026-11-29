import { sumOf } from "@std/collections/sum-of";
import { dijkstras, getPath } from "@utilities/dijkstras.ts";
import { run } from "@utilities/solution.ts";
import { throw_ } from "@utilities/throw.ts";
import { equalTo, solve } from "yalps";

type Bitmask = number & { Bitmask: true };
const asBitmask = (n: number) => n as Bitmask;

interface Machine {
  readonly targetState: Bitmask;
  readonly buttons: readonly number[][];
  readonly buttonBitmasks: readonly Bitmask[];
  readonly joltage: readonly number[];
}

const targetStateRegExp = /\[([.#]+)\]/;
const buttonRegExp = /\(([\d,]+)\)/g;
const joltageRegExp = /\{([\d,]+)\}/;
const parseMachines = (input: string) =>
  input
    .trim()
    .split("\n")
    .map((line): Machine => {
      const [, targetStateMatch] = line.match(targetStateRegExp) ?? throw_();
      const buttonMatches = line.matchAll(buttonRegExp).toArray();
      const [, joltageMatch] = line.match(joltageRegExp) ?? throw_();
      const buttons = buttonMatches.map(([, buttonsMatch]) =>
        buttonsMatch.split(",").map(Number),
      );

      return {
        targetState: (() => {
          let targetState = 0;
          for (const [i, char] of targetStateMatch.split("").entries()) {
            if (char === ".") continue;
            targetState |= 1 << i;
          }
          return asBitmask(targetState);
        })(),
        buttons,
        buttonBitmasks: buttons.map((bits) => {
          let button = 0;
          for (const bit of bits) {
            button |= 1 << bit;
          }
          return asBitmask(button);
        }),
        joltage: joltageMatch.split(",").map(Number),
      };
    });

export const part1 = (input: string) => {
  return sumOf(parseMachines(input), (machine) => {
    const { previous } = dijkstras<Bitmask>(
      asBitmask(0),
      function* (state) {
        if (state === machine.targetState) return;
        for (const button of machine.buttonBitmasks) {
          yield asBitmask(state ^ button);
        }
      },
      () => 1,
    );
    const path = getPath(machine.targetState, previous);
    return path.length - 1;
  });
};

export const part2 = (input: string) => {
  return sumOf(parseMachines(input), (machine) => {
    const solution = solve({
      direction: "minimize",
      objective: "presses",
      variables: new Map(
        machine.buttons.map(
          (button, i) =>
            [
              `b${String(i)}`,
              new Map([
                ["presses", 1],
                ...button.map((joltage) => [`j${String(joltage)}`, 1] as const),
              ]),
            ] as const,
        ),
      ),
      constraints: new Map(
        machine.joltage.map(
          (joltage, i) => [`j${String(i)}`, equalTo(joltage)] as const,
        ),
      ),
      integers: true,
    });
    if (solution.status !== "optimal") throw new Error("No solution found");
    return solution.result;
  });
};

await run(import.meta, { part1, part2 });
