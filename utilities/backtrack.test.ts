import { sumOf } from "@std/collections";
import { describe, expect, test } from "bun:test";
import { backtrack } from "./backtrack.ts";
import { identity } from "./identity.ts";

describe("backtrack", () => {
  function findSum(numbers: number[], target: number) {
    interface P {
      numbers: number[];
      target: number;
    }

    interface C {
      left: number[];
      picked: number[];
    }

    return [
      {
        root: ({ numbers }) => ({ picked: [], left: numbers }),
        reject: ({ target }, { picked }) => sumOf(picked, identity) > target,
        accept: ({ target }, { picked }) => sumOf(picked, identity) === target,
        *extensions(_, { left, picked }) {
          for (const [i, n] of left.entries()) {
            yield { picked: picked.concat([n]), left: left.toSpliced(i, 1) };
          }
        },
      },
      { numbers, target },
    ] satisfies Parameters<typeof backtrack<P, C>>;
  }

  test("N = 4", () => {
    const solutions = [...backtrack(...findSum([8, 5, 4, 2], 9))];
    expect(solutions.map((s) => s.picked)).toEqual([
      [5, 4],
      [4, 5],
    ]);

    const noSolutions = [...backtrack(...findSum([8, 5, 4, 2], 99))];
    expect(noSolutions).toEqual([]);
  });

  test("N = 16", () => {
    const numbers = [
      997, 811, 643, 521, 419, 337, 269, 211, 167, 131, 103, 79, 61, 47, 37, 29,
    ];
    const [solution] = backtrack(...findSum(numbers, 897));
    expect(solution.picked).toEqual([337, 211, 167, 103, 79]);
  });
});
