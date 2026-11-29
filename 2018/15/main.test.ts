import { describe, expect, test } from "bun:test";
import { point } from "@utilities/grid/Point.ts";
import { ObjectMap } from "@utilities/ObjectMap.ts";
import { getAnswersFor, getInputFor } from "@utilities/solution.ts";
import { throw_ } from "@utilities/throw.ts";
import {
  changeElfAttackPower,
  getUnitsInTurnOrder,
  move,
  NoReachableTargets,
  NoTargets,
  parseInput,
  part1,
  part2,
  playUntilEnd,
  stringifyState,
} from "./main.ts";

const { part1Answer, part2Answer } = await getAnswersFor<
  typeof import("./main.ts")
>(import.meta);

describe("move", () => {
  const example1 = parseInput(`\
#######
#E..G.#
#...#.#
#.G.#G#
#######
`);
  test("move(example 1, elf)", () => {
    const result = move(
      example1.map,
      example1.units,
      example1.units.get(point(1, 1)) ?? throw_(),
    );
    expect(result).toEqual(point(2, 1));
  });

  test("move(example 1, corner goblin)", () => {
    const result = move(
      example1.map,
      example1.units,
      example1.units.get(point(5, 3)) ?? throw_(),
    );
    expect(result).toBe(NoReachableTargets);
  });

  const example2 = parseInput(`\
#######
#.E...#
#...?.#
#..?G?#
#######
`);
  test("move(example 2)", () => {
    const result = move(
      example2.map,
      example2.units,
      example2.units.get(point(2, 1)) ?? throw_(),
    );
    expect(result).toEqual(point(3, 1));
  });

  const example3 = parseInput(`\
#########
#G..G..G#
#.......#
#.......#
#G..E..G#
#.......#
#.......#
#G..G..G#
#########
`);
  test("move(example 3)", () => {
    const { map } = example3;
    let { units } = example3;

    const moveAll = () => {
      for (const unit of getUnitsInTurnOrder(units)) {
        const nextPosition = move(map, units, unit);
        if (nextPosition === NoTargets || nextPosition === NoReachableTargets) {
          continue;
        }

        const nextUnits = ObjectMap.from(units);
        nextUnits.delete(unit.position);
        nextUnits.set(nextPosition, { ...unit, position: nextPosition });

        units = nextUnits;
      }
    };

    moveAll();
    expect(stringifyState(map, units)).toBe(
      `\
#########
#.G...G.#
#...G...#
#...E..G#
#.G.....#
#.......#
#G..G..G#
#.......#
#########`,
    );

    moveAll();
    expect(stringifyState(map, units)).toBe(
      `\
#########
#..G.G..#
#...G...#
#.G.E.G.#
#.......#
#G..G..G#
#.......#
#.......#
#########`,
    );

    moveAll();
    expect(stringifyState(map, units)).toBe(
      `\
#########
#.......#
#..GGG..#
#..GEG..#
#G..G...#
#......G#
#.......#
#.......#
#########`,
    );
  });
});

describe("playUntilEnd", () => {
  const example1 = parseInput(`\
#######
#.G...#
#...EG#
#.#.#G#
#..G#E#
#.....#
#######
`);
  test("playUntilEnd(example 1)", () => {
    const result = playUntilEnd(example1.map, example1.units);
    expect(result).toBe(47);
  });

  test("playUntilEnd(example 1) - 15 power", () => {
    const units = changeElfAttackPower(example1.units, 15);
    const result = playUntilEnd(example1.map, units);
    expect(result).toBe(29);
  });

  const example2 = parseInput(`\
#######
#G..#E#
#E#E.E#
#G.##.#
#...#E#
#...E.#
#######
`);
  test("playUntilEnd(example 2)", () => {
    const result = playUntilEnd(example2.map, example2.units);
    expect(result).toBe(37);
  });

  const example3 = parseInput(`\
#######
#E..EG#
#.#G.E#
#E.##E#
#G..#.#
#..E#.#
#######
`);
  test("playUntilEnd(example 3)", () => {
    const result = playUntilEnd(example3.map, example3.units);
    expect(result).toBe(46);
  });

  test("playUntilEnd(example 3) - 4 power", () => {
    const units = changeElfAttackPower(example3.units, 4);
    const result = playUntilEnd(example3.map, units);
    expect(result).toBe(33);
  });

  const example4 = parseInput(`\
#######
#E.G#.#
#.#G..#
#G.#.G#
#G..#.#
#...E.#
#######
`);
  test("playUntilEnd(example 4)", () => {
    const result = playUntilEnd(example4.map, example4.units);
    expect(result).toBe(35);
  });

  test("playUntilEnd(example 4) - 15 power", () => {
    const units = changeElfAttackPower(example4.units, 15);
    const result = playUntilEnd(example4.map, units);
    expect(result).toBe(37);
  });

  const example5 = parseInput(`\
#######
#.E...#
#.#..G#
#.###.#
#E#G#G#
#...#G#
#######
`);
  test("playUntilEnd(example 5)", () => {
    const result = playUntilEnd(example5.map, example5.units);
    expect(result).toBe(54);
  });

  test("playUntilEnd(example 5) - 12 power", () => {
    const units = changeElfAttackPower(example5.units, 12);
    const result = playUntilEnd(example5.map, units);
    expect(result).toBe(39);
  });

  const example6 = parseInput(`\
#########
#G......#
#.E.#...#
#..##..G#
#...##..#
#...#...#
#.G...G.#
#.....G.#
#########
`);
  test("playUntilEnd(example 6)", () => {
    const result = playUntilEnd(example6.map, example6.units);
    expect(result).toBe(20);
  });

  test("playUntilEnd(example 6) - 34 power", () => {
    const units = changeElfAttackPower(example6.units, 34);
    const result = playUntilEnd(example6.map, units);
    expect(result).toBe(30);
  });
});

describe("part1", () => {
  test(
    "input",
    async () => {
      expect(part1(await getInputFor(import.meta))).toBe(part1Answer);
    },
    { timeout: 20000 },
  );
});

describe("part2", () => {
  test(
    "input",
    async () => {
      expect(part2(await getInputFor(import.meta))).toBe(part2Answer);
    },
    { timeout: 90000 },
  );
});
