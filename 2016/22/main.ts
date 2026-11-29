import { unreachable } from "@std/assert";
import { sumOf } from "@std/collections";
import { aStar } from "@utilities/aStar.ts";
import { findPosition } from "@utilities/grid/findPosition.ts";
import { getAdjacentPointsInBounds } from "@utilities/grid/getAdjacentPoints.ts";
import { getManhattanDistance } from "@utilities/grid/getManhattanDistance.ts";
import { getPoint } from "@utilities/grid/getPoint.ts";
import { Grid } from "@utilities/grid/Grid.ts";
import { isSamePoint } from "@utilities/grid/isSamePoint.ts";
import { Point, point } from "@utilities/grid/Point.ts";
import { setPoint } from "@utilities/grid/setPoint.ts";
import { swap } from "@utilities/grid/swap.ts";
import { pickN } from "@utilities/pickN.ts";
import { range } from "@utilities/range.ts";
import { run } from "@utilities/solution.ts";
import { throw_ } from "@utilities/throw.ts";

interface Node {
  position: Point;
  size: number;
  used: number;
  available: number;
}

const parseNodes = (input: string) => {
  const lines = input.trim().split("\n");
  const dataLines = lines.slice(2);
  return dataLines.map((line): Node => {
    const match =
      line.match(
        /node-x(?<x>\d+)-y(?<y>\d+)\s+(?<size>\d+)T\s+(?<used>\d+)T\s+(?<available>\d+)T/,
      ) ?? unreachable();

    return {
      position: point(
        Number((match.groups ?? throw_()).x),
        Number((match.groups ?? throw_()).y),
      ),
      size: Number((match.groups ?? throw_()).size),
      used: Number((match.groups ?? throw_()).used),
      available: Number((match.groups ?? throw_()).available),
    };
  });
};

export const part1 = (input: string) => {
  return sumOf(pickN(parseNodes(input), 2), ([a, b]) => {
    const [from, to] = a.available > b.available ? [b, a] : [a, b];
    if (from.used === 0) return 0;
    return from.used <= to.available ? 1 : 0;
  });
};

export const part2 = (input: string) => {
  const nodes = parseNodes(input);

  enum NodeType {
    Empty = "_",
    Filled = ".",
    Obstacle = "#",
    Goal = "G",
  }

  const freeNodeSize = (nodes.find((node) => node.used === 0) ?? throw_()).size;
  const [width, height] = (() => {
    const lastNode = nodes.at(-1) ?? throw_();
    return [lastNode.position.x + 1, lastNode.position.y + 1];
  })();
  const initialGoalPosition = point(width - 1, 0);
  const targetGoalPosition = point(0, 0);

  const grid: Grid<NodeType> = range(1, height)
    .map(() =>
      range(1, width)
        .map(() => NodeType.Empty)
        .toArray(),
    )
    .toArray();
  for (const node of nodes) {
    const type = (() => {
      if (node.used === 0) return NodeType.Empty;
      if (node.used > freeNodeSize) return NodeType.Obstacle;

      return isSamePoint(node.position, initialGoalPosition)
        ? NodeType.Goal
        : NodeType.Filled;
    })();
    setPoint(grid, node.position, type);
  }

  const path = aStar(
    grid,
    function* (grid) {
      const emptyNodePosition =
        findPosition(grid, (n) => n === NodeType.Empty) ?? throw_();

      for (const adjacent of getAdjacentPointsInBounds(
        grid,
        emptyNodePosition,
      )) {
        const adjacentNode = getPoint(grid, adjacent);
        if (adjacentNode === NodeType.Obstacle) continue;

        yield swap(grid, emptyNodePosition, adjacent);
      }
    },
    () => 1,
    (grid) => getPoint(grid, targetGoalPosition) === NodeType.Goal,
    (grid) => {
      const currentGoalPosition =
        findPosition(grid, (n) => n === NodeType.Goal) ?? throw_();
      const emptyNodePosition =
        findPosition(grid, (n) => n === NodeType.Empty) ?? throw_();
      const goalDistance = getManhattanDistance(
        targetGoalPosition,
        currentGoalPosition,
      );
      const goalToEmptyDistance = getManhattanDistance(
        currentGoalPosition,
        emptyNodePosition,
      );
      return 5 * goalDistance + goalToEmptyDistance;
    },
  );

  return path.length - 1;
};

await run(import.meta, { part1, part2 });
