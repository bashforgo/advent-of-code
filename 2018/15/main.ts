import { unreachable } from "@std/assert";
import { sumOf } from "@std/collections";
import { ascend } from "@std/data-structures";
import { dijkstras } from "@utilities/dijkstras.ts";
import { comparePoints } from "@utilities/grid/comparePoints.ts";
import { getAdjacentPoints } from "@utilities/grid/getAdjacentPoints.ts";
import { getPoint } from "@utilities/grid/getPoint.ts";
import { Grid } from "@utilities/grid/Grid.ts";
import { gridEntries } from "@utilities/grid/gridEntries.ts";
import { mapGrid } from "@utilities/grid/mapGrid.ts";
import { Point } from "@utilities/grid/Point.ts";
import { isEnum } from "@utilities/isEnum.ts";
import { ObjectMap } from "@utilities/ObjectMap.ts";
import { ObjectSet } from "@utilities/ObjectSet.ts";
import { range } from "@utilities/range.ts";
import { run } from "@utilities/solution.ts";

const INITIAL_HIT_POINTS = 200;
const DEFAULT_ATTACK_POWER = 3;

enum Tile {
  Wall = "#",
  Open = ".",
}

type Map = Grid<Tile>;

enum UnitType {
  Elf = "E",
  Goblin = "G",
}

interface Unit {
  readonly type: UnitType;
  readonly position: Point;
  readonly hitPoints: number;
  readonly attackPower: number;
}

type Units = ObjectMap<Point, Unit>;

export const parseInput = (input: string) => {
  const rawMap = input
    .trim()
    .split("\n")
    .map((line) => line.split(""));
  const map: Map = mapGrid(rawMap, (tile) =>
    isEnum(Tile, tile) ? tile : Tile.Open,
  );
  const units: Units = ObjectMap.from(
    gridEntries(rawMap)
      .flatMap(([position, tile]) =>
        isEnum(UnitType, tile)
          ? [
              {
                type: tile,
                position,
                hitPoints: INITIAL_HIT_POINTS,
                attackPower: DEFAULT_ATTACK_POWER,
              },
            ]
          : [],
      )
      .map((unit) => [unit.position, unit]),
  );
  return { map, units };
};

export const NoTargets = Symbol("NoTargets");
export const NoReachableTargets = Symbol("NoReachableTargets");

export const move = (
  map: Map,
  units: Units,
  unit: Unit,
): Point | typeof NoTargets | typeof NoReachableTargets => {
  const targets = units.filter((target) => target.type !== unit.type);
  if (targets.size === 0) return NoTargets;

  const inRange = ObjectSet.from(
    targets
      .values()
      .flatMap((target) => getAdjacentPoints(target.position))
      .filter((p) => getPoint(map, p) === Tile.Open),
  );
  if (inRange.has(unit.position)) return unit.position;

  const { distances, previous } = dijkstras(
    unit.position,
    (point) =>
      getAdjacentPoints(point)
        .filter((p) => getPoint(map, p) === Tile.Open)
        .filter((p) => !units.has(p)),
    () => 1,
  );

  const canMove = inRange.values().some((p) => distances.has(p));
  if (!canMove) return NoReachableTargets;

  const [[chosen]] = Array.from(inRange)
    .map((p) => [p, distances.get(p) ?? Infinity] as const)
    .sort(([aPosition, aDistance], [bPosition, bDistance]) => {
      const distanceOrd = ascend(aDistance, bDistance);
      if (distanceOrd !== 0) return distanceOrd;
      return comparePoints(aPosition, bPosition);
    });

  const backwards = dijkstras(
    chosen,
    (point) => previous.get(point)?.values() ?? [],
    () => 1,
  );

  const [[nextPosition]] = getAdjacentPoints(unit.position)
    .flatMap((p) => {
      const distance = backwards.distances.get(p);
      if (distance == null) return [];
      return [[p, distance]] as const;
    })
    .toArray()
    .sort(([aPosition, aDistance], [bPosition, bDistance]) => {
      const distanceOrd = ascend(aDistance, bDistance);
      if (distanceOrd !== 0) return distanceOrd;
      return comparePoints(aPosition, bPosition);
    });

  return nextPosition;
};

export const getUnitsInTurnOrder = (units: Units) => {
  return Array.from(units.values()).sort((a, b) =>
    comparePoints(a.position, b.position),
  );
};

const attack = (units: Units, unit: Unit) => {
  const targets = units.filter((target) => target.type !== unit.type);

  const [target] = getAdjacentPoints(unit.position)
    .map((p) => targets.get(p))
    .filter((target) => target != null)
    .toArray()
    .sort((a, b) => {
      const hitPointsOrd = ascend(a.hitPoints, b.hitPoints);
      if (hitPointsOrd !== 0) return hitPointsOrd;
      return comparePoints(a.position, b.position);
    });

  if (target == null) return null;

  return {
    ...target,
    hitPoints: target.hitPoints - unit.attackPower,
  };
};

const round = (map: Map, units: Units) => {
  for (let unit of getUnitsInTurnOrder(units)) {
    const maybeUnit = units.get(unit.position);
    const isDead = maybeUnit == null;
    if (isDead) continue;
    unit = maybeUnit;

    const nextPosition = move(map, units, unit);
    if (nextPosition === NoTargets) return NoTargets;
    if (nextPosition === NoReachableTargets) continue;

    units.delete(unit.position);
    unit = { ...unit, position: nextPosition };
    units.set(nextPosition, unit);

    const attackedUnit = attack(units, unit);
    if (attackedUnit == null) continue;

    if (attackedUnit.hitPoints <= 0) {
      units.delete(attackedUnit.position);
    } else {
      units.set(attackedUnit.position, attackedUnit);
    }
  }
};

function* play(map: Map, units: Units) {
  while (true) {
    const result = round(map, units);
    yield result;
    if (result === NoTargets) return;
  }
}

export const playUntilEnd = (map: Map, units: Units) => {
  units = ObjectMap.from(units);
  const gameEntries = play(map, units).map((result, i) => [result, i] as const);
  for (const [result, i] of gameEntries) {
    if (result === NoTargets) return i;
  }
  unreachable();
};

export const part1 = (input: string) => {
  const { map, units } = parseInput(input);
  const numberOfRounds = playUntilEnd(map, units);
  const outcome =
    numberOfRounds * sumOf(units.values(), (unit) => unit.hitPoints);
  return outcome;
};

const computeNumberOfElves = (units: Units) => {
  return sumOf(units.values(), (unit) => (unit.type === UnitType.Elf ? 1 : 0));
};

export const changeElfAttackPower = (units: Units, attackPower: number) => {
  return units.map((unit) => ({
    ...unit,
    attackPower: unit.type === UnitType.Elf ? attackPower : unit.attackPower,
  }));
};

export const part2 = (input: string) => {
  const { map, units: initialUnits } = parseInput(input);
  const initialNumberOfElves = computeNumberOfElves(initialUnits);

  for (const attackPower of range(DEFAULT_ATTACK_POWER + 1, Infinity)) {
    const units = changeElfAttackPower(initialUnits, attackPower);

    const gameEntries = play(map, units).map(
      (result, i) => [result, i] as const,
    );
    for (const [result, i] of gameEntries) {
      const numberOfElves = computeNumberOfElves(units);
      if (numberOfElves < initialNumberOfElves) break;

      if (result === NoTargets) {
        const outcome = i * sumOf(units.values(), (unit) => unit.hitPoints);
        return outcome;
      }
    }
  }
};

export const stringifyState = (
  map: Map,
  units: Units,
  annotateRow?: (units: Unit[]) => string,
) => {
  return mapGrid(map, (tile, position) => {
    const unit = units.get(position);
    return unit == null ? tile : unit.type;
  })
    .map((row, y) => {
      const rowString = row.join("");
      if (annotateRow == null) return rowString;

      const unitsInRow = getUnitsInRow(units, y);
      return `${rowString} ${annotateRow(unitsInRow)}`;
    })
    .join("\n");
};

const getUnitsInRow = (units: Units, row: number) => {
  return units
    .filter((unit) => unit.position.y === row)
    .values()
    .toArray()
    .sort((a, b) => comparePoints(a.position, b.position));
};

// eslint-disable-next-line @typescript-eslint/no-unused-vars -- kept for debugging
const annotateRowWithHitPoints = (units: Unit[]) => {
  return units
    .map((unit) => `${unit.type}(${String(unit.hitPoints)})`)
    .join(", ");
};

await run(import.meta, { part1, part2 });
