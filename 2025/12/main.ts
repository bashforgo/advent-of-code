import { sumOf, zip } from "@std/collections";
import { Grid } from "@utilities/grid/Grid.ts";
import { rotateClockwise } from "@utilities/grid/rotate.ts";
import { ObjectSet } from "@utilities/ObjectSet.ts";
import { run } from "@utilities/solution.ts";
import { throw_ } from "@utilities/throw.ts";
import { toEnum } from "@utilities/toEnum.ts";

enum Tile {
  Empty = ".",
  Filled = "#",
}
type Shape = Grid<Tile>;
interface Present {
  id: number;
  shapeRotations: ObjectSet<Shape>;
  numberOfFilledTiles: number;
}

interface Region {
  width: number;
  height: number;
  presentRequirements: number[];
}

const parseInput = (input: string) => {
  const sections = input.trim().split("\n\n");
  const regionsString = sections.pop() ?? throw_();
  const shapesStrings = sections;

  const presents = shapesStrings.map((shapeString): Present => {
    const [idLine, ...shapeLines] = shapeString.split("\n");
    const id = Number(idLine.slice(0, -1));
    const shape = shapeLines.map((line) =>
      line.split("").map((tile) => toEnum(Tile, tile)),
    );
    return {
      id,
      shapeRotations: ObjectSet.from(
        (function* () {
          let currentShape: Shape = shape;
          yield currentShape;
          currentShape = rotateClockwise(currentShape);
          yield currentShape;
          currentShape = rotateClockwise(currentShape);
          yield currentShape;
          currentShape = rotateClockwise(currentShape);
          yield currentShape;
        })(),
      ),
      numberOfFilledTiles: shape.flat().filter((tile) => tile === Tile.Filled)
        .length,
    };
  });

  const regions = regionsString.split("\n").map((regionLine): Region => {
    const [sizeString, presentsString] = regionLine.split(": ");
    const [widthString, heightString] = sizeString.split("x");
    const width = Number(widthString);
    const height = Number(heightString);
    const presentRequirements = presentsString.split(" ").map(Number);
    return { width, height, presentRequirements };
  });

  return { presents, regions };
};

export const part1 = (input: string) => {
  const { presents, regions } = parseInput(input);
  return regions.filter((region) => {
    const totalRequiredTiles = sumOf(
      zip(region.presentRequirements, presents),
      ([requirement, present]) => requirement * present.numberOfFilledTiles,
    );
    const area = region.width * region.height;
    return totalRequiredTiles <= area;
  }).length;
};

await run(import.meta, { part1 });
