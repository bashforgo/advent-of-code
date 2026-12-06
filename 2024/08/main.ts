import { Grid } from "@utilities/grid/Grid.ts";
import { point } from "@utilities/grid/Point.ts";
import { addPoints } from "@utilities/grid/addPoints.ts";
import { getPoint } from "@utilities/grid/getPoint.ts";
import { multiplyPoint } from "@utilities/grid/multiplyPoint.ts";
import { subtractPoints } from "@utilities/grid/subtractPoints.ts";
import { run } from "@utilities/solution.ts";
import { throw_ } from "@utilities/throw.ts";

const parseMap = (input: string) => {
  const lines = input.trim().split("\n");
  const map: Grid<string> = lines.map((line) => line.split(""));
  const points = map.flatMap((row, y) => row.flatMap((_, x) => [point(x, y)]));
  const antennas = points.filter((p) => getPoint(map, p) !== ".");
  const antennasByFrequency = Map.groupBy(
    antennas,
    (p) => getPoint(map, p) ?? throw_(),
  );
  return { map, points, antennasByFrequency };
};

export const part1 = (input: string) => {
  const { map, points, antennasByFrequency } = parseMap(input);
  const part1Antinodes = points.filter((p) => {
    for (const [frequency, antennas] of antennasByFrequency) {
      for (const antenna of antennas) {
        const v = subtractPoints(antenna, p);
        if (v.x === 0 && v.y === 0) continue;

        const doubleV = multiplyPoint(v, 2);
        const doubleDistance = addPoints(p, doubleV);
        const isSameFrequencyDoubleDistance =
          getPoint(map, doubleDistance) === frequency;
        if (isSameFrequencyDoubleDistance) return true;
      }
    }
  });
  return part1Antinodes.length;
};

function* allPairs<T>(array: T[]) {
  for (let i = 0; i < array.length; i++) {
    for (let j = i + 1; j < array.length; j++) {
      yield [array[i], array[j]] as const;
    }
  }
}

export const part2 = (input: string) => {
  const { points, antennasByFrequency } = parseMap(input);
  const frequencyLines = Array.from(
    antennasByFrequency.values().flatMap((antennas) => allPairs(antennas)),
  );

  const part2AntinodeCoordinates = points.filter((p) => {
    for (const [antenna1, antenna2] of frequencyLines) {
      const v = subtractPoints(p, antenna1);
      const u = subtractPoints(antenna2, antenna1);
      const intersectsLine = v.x * u.y === v.y * u.x;
      if (intersectsLine) return true;
    }
  });
  return part2AntinodeCoordinates.length;
};

await run(import.meta, { part1, part2 });
