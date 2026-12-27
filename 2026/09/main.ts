import { sumOf } from "@std/collections";
import { backtrack } from "@utilities/backtrack.ts";
import { Direction, oppositeDirection } from "@utilities/grid/Direction.ts";
import { getAdjacentPoint } from "@utilities/grid/getAdjacentPoint.ts";
import { getAdjacentPointsInBounds } from "@utilities/grid/getAdjacentPoints.ts";
import { getPoint } from "@utilities/grid/getPoint.ts";
import { Grid } from "@utilities/grid/Grid.ts";
import { gridEntries } from "@utilities/grid/gridEntries.ts";
import { mapGrid } from "@utilities/grid/mapGrid.ts";
import { Point } from "@utilities/grid/Point.ts";
import { setPoint } from "@utilities/grid/setPoint.ts";
import { run } from "@utilities/solution.ts";
import { throw_ } from "@utilities/throw.ts";
import { toEnum } from "@utilities/toEnum.ts";
import { UnionFind } from "@utilities/UnionFind.ts";

export enum Tile {
  Obstruction = "#",
  DamagedTrace = ".",
  NorthSouthTrace = "|",
  EastWestTrace = "-",
  SouthEastTrace = "F",
  SouthWestTrace = "7",
  NorthEastTrace = "L",
  NorthWestTrace = "J",
}

export type Tiles = Grid<Tile>;

const DIRECTIONS_BY_TRACE = {
  [Tile.NorthSouthTrace]: new Set([Direction.North, Direction.South]),
  [Tile.EastWestTrace]: new Set([Direction.East, Direction.West]),
  [Tile.SouthEastTrace]: new Set([Direction.South, Direction.East]),
  [Tile.SouthWestTrace]: new Set([Direction.South, Direction.West]),
  [Tile.NorthEastTrace]: new Set([Direction.North, Direction.East]),
  [Tile.NorthWestTrace]: new Set([Direction.North, Direction.West]),
} as const;

export const parseInput = (input: string) => {
  const lines = input.trim().split("\n");
  const characters = lines.map((l) => l.split(""));
  const tiles = mapGrid(characters, (character) =>
    toEnum(Tile, character),
  ) satisfies Tiles;
  return { tiles };
};

export class CandidatesBitmask {
  static #VALUE_OF = {
    [Tile.NorthSouthTrace]: 1 << 0,
    [Tile.EastWestTrace]: 1 << 1,
    [Tile.SouthEastTrace]: 1 << 2,
    [Tile.SouthWestTrace]: 1 << 3,
    [Tile.NorthEastTrace]: 1 << 4,
    [Tile.NorthWestTrace]: 1 << 5,
  } as const;

  static #DEFAULT_VALUE =
    CandidatesBitmask.#VALUE_OF[Tile.NorthSouthTrace] |
    CandidatesBitmask.#VALUE_OF[Tile.EastWestTrace] |
    CandidatesBitmask.#VALUE_OF[Tile.SouthEastTrace] |
    CandidatesBitmask.#VALUE_OF[Tile.SouthWestTrace] |
    CandidatesBitmask.#VALUE_OF[Tile.NorthEastTrace] |
    CandidatesBitmask.#VALUE_OF[Tile.NorthWestTrace];

  static [Direction.North] = new CandidatesBitmask(
    CandidatesBitmask.#VALUE_OF[Tile.NorthSouthTrace] |
      CandidatesBitmask.#VALUE_OF[Tile.NorthEastTrace] |
      CandidatesBitmask.#VALUE_OF[Tile.NorthWestTrace],
  );

  static [Direction.East] = new CandidatesBitmask(
    CandidatesBitmask.#VALUE_OF[Tile.EastWestTrace] |
      CandidatesBitmask.#VALUE_OF[Tile.SouthEastTrace] |
      CandidatesBitmask.#VALUE_OF[Tile.NorthEastTrace],
  );

  static [Direction.South] = new CandidatesBitmask(
    CandidatesBitmask.#VALUE_OF[Tile.NorthSouthTrace] |
      CandidatesBitmask.#VALUE_OF[Tile.SouthEastTrace] |
      CandidatesBitmask.#VALUE_OF[Tile.SouthWestTrace],
  );

  static [Direction.West] = new CandidatesBitmask(
    CandidatesBitmask.#VALUE_OF[Tile.EastWestTrace] |
      CandidatesBitmask.#VALUE_OF[Tile.SouthWestTrace] |
      CandidatesBitmask.#VALUE_OF[Tile.NorthWestTrace],
  );

  #value: number;

  constructor(value = CandidatesBitmask.#DEFAULT_VALUE) {
    this.#value = value;
  }

  difference(other: CandidatesBitmask) {
    this.#value = this.#value & ~other.#value;
  }

  intersection(other: CandidatesBitmask) {
    this.#value = this.#value & other.#value;
  }

  only() {
    switch (this.#value) {
      case CandidatesBitmask.#VALUE_OF[Tile.NorthSouthTrace]:
        return Tile.NorthSouthTrace;
      case CandidatesBitmask.#VALUE_OF[Tile.EastWestTrace]:
        return Tile.EastWestTrace;
      case CandidatesBitmask.#VALUE_OF[Tile.SouthEastTrace]:
        return Tile.SouthEastTrace;
      case CandidatesBitmask.#VALUE_OF[Tile.SouthWestTrace]:
        return Tile.SouthWestTrace;
      case CandidatesBitmask.#VALUE_OF[Tile.NorthEastTrace]:
        return Tile.NorthEastTrace;
      case CandidatesBitmask.#VALUE_OF[Tile.NorthWestTrace]:
        return Tile.NorthWestTrace;
      default:
        return null;
    }
  }

  *values() {
    if (this.#value & CandidatesBitmask.#VALUE_OF[Tile.NorthSouthTrace]) {
      yield Tile.NorthSouthTrace;
    }
    if (this.#value & CandidatesBitmask.#VALUE_OF[Tile.EastWestTrace]) {
      yield Tile.EastWestTrace;
    }
    if (this.#value & CandidatesBitmask.#VALUE_OF[Tile.SouthEastTrace]) {
      yield Tile.SouthEastTrace;
    }
    if (this.#value & CandidatesBitmask.#VALUE_OF[Tile.SouthWestTrace]) {
      yield Tile.SouthWestTrace;
    }
    if (this.#value & CandidatesBitmask.#VALUE_OF[Tile.NorthEastTrace]) {
      yield Tile.NorthEastTrace;
    }
    if (this.#value & CandidatesBitmask.#VALUE_OF[Tile.NorthWestTrace]) {
      yield Tile.NorthWestTrace;
    }
  }
}

interface Snapshot {
  point: Point;
  connectedSnapshot: ReturnType<UnionFind<Point>["snapshot"]>;
  closedLength: number;
}

export class Board {
  #history: Snapshot[] = [];

  private constructor(
    public tiles: Tiles,
    public connected: UnionFind<Point>,
    public closed: [number, Point][],
  ) {}

  static from(tiles: Tiles) {
    const connected = new UnionFind<Point>();
    const board = new Board(tiles, connected, []);

    for (const [point] of gridEntries(tiles)) {
      board.#connect(point, false);
    }

    return board;
  }

  getPoint(point: Point) {
    return getPoint(this.tiles, point);
  }

  setPoint(point: Point, tile: Tile) {
    this.#history.push({
      point,
      connectedSnapshot: this.connected.snapshot(),
      closedLength: this.closed.length,
    });

    setPoint(this.tiles, point, tile);

    this.#connect(point);

    for (const adjacent of getAdjacentPointsInBounds(this.tiles, point)) {
      this.inferPoint(adjacent);
    }
  }

  #connect(point: Point, loopDetection = true) {
    const tile = this.getPoint(point) ?? throw_();

    switch (tile) {
      case Tile.Obstruction:
      case Tile.DamagedTrace:
        return;
    }

    const directions = DIRECTIONS_BY_TRACE[tile];

    const [p, q] = directions.values().map((d) => getAdjacentPoint(point, d));
    const closesLoop = loopDetection && this.connected.isConnected(p, q);

    for (const adjacentPoint of [p, q]) {
      const adjacentTile = this.getPoint(adjacentPoint) ?? throw_();
      if (adjacentTile === Tile.DamagedTrace) continue;
      this.connected.union(point, adjacentPoint);
    }

    if (closesLoop) {
      this.closed.push([this.connected.sizeOf(point), point]);
    }
  }

  inferTraces() {
    for (const [point] of gridEntries(this.tiles)) {
      this.inferPoint(point);
    }
  }

  inferPoint(point: Point) {
    const tile = this.getPoint(point);
    if (tile !== Tile.DamagedTrace) return;

    const candidates = this.computeCandidates(point);
    const only = candidates.only();
    if (only == null) return;

    this.setPoint(point, only);
  }

  computeCandidates(point: Point) {
    const candidates = new CandidatesBitmask();

    const updateCandidatesFromAdjacent = (direction: Direction) => {
      const adjacent = this.getPoint(getAdjacentPoint(point, direction));

      switch (adjacent) {
        case undefined:
        case Tile.Obstruction: {
          candidates.difference(CandidatesBitmask[direction]);
          break;
        }
        case Tile.DamagedTrace: {
          break;
        }
        default: {
          const shouldBeConnected = DIRECTIONS_BY_TRACE[adjacent].has(
            oppositeDirection[direction],
          );
          if (shouldBeConnected) {
            candidates.intersection(CandidatesBitmask[direction]);
          } else {
            candidates.difference(CandidatesBitmask[direction]);
          }
        }
      }
    };

    updateCandidatesFromAdjacent(Direction.North);
    updateCandidatesFromAdjacent(Direction.East);
    updateCandidatesFromAdjacent(Direction.South);
    updateCandidatesFromAdjacent(Direction.West);

    return candidates;
  }

  snapshot() {
    const snapshot = this.#history.length;
    return {
      rollback: () => {
        while (this.#history.length > snapshot) {
          this.undo();
        }
      },
    };
  }

  undo() {
    const snapshot = this.#history.pop();
    if (snapshot == null) return;

    const { point, connectedSnapshot, closedLength } = snapshot;
    setPoint(this.tiles, point, Tile.DamagedTrace);
    connectedSnapshot.rollback();
    this.closed.splice(closedLength);
  }
}

export const computePrintTime = (tiles: Tiles) => {
  return sumOf(gridEntries(tiles), ([point, tile]) => {
    const positionFactor = positionFactorOf(point);

    switch (tile) {
      case Tile.Obstruction: {
        return 0;
      }
      case Tile.DamagedTrace: {
        return 0;
      }
      case Tile.NorthSouthTrace: {
        return positionFactor * 2;
      }
      case Tile.EastWestTrace: {
        return positionFactor * 3;
      }
      case Tile.SouthEastTrace: {
        return positionFactor * 5;
      }
      case Tile.SouthWestTrace: {
        return positionFactor * 7;
      }
      case Tile.NorthEastTrace: {
        return positionFactor * 11;
      }
      case Tile.NorthWestTrace: {
        return positionFactor * 13;
      }
    }
  });
};

export function positionFactorOf({ x, y }: Point) {
  return 1 + y + 1000 * x;
}

export const part1 = (input: string) => {
  const { tiles } = parseInput(input);

  const board = Board.from(tiles);
  board.inferTraces();

  return computePrintTime(board.tiles);
};

export const part2 = (input: string) => {
  const { tiles } = parseInput(input);

  const numberOfTiles = tiles.length * tiles[0].length;
  const numberOfObstructions = sumOf(tiles.flat(), (t) =>
    t === Tile.Obstruction ? 1 : 0,
  );
  const expectedLoopSize = numberOfTiles - numberOfObstructions;

  const board = Board.from(tiles);
  board.inferTraces();

  const [{ board: solution }] = backtrack(
    {
      root: () => ({ board }),
      reject: (_, { board }) =>
        board.closed.some(([l]) => {
          return l < expectedLoopSize;
        }),
      accept: (_, { board }) =>
        board.closed.some(([l]) => l === expectedLoopSize),
      *extensions(_, { board }) {
        const [point] =
          gridEntries(board.tiles).find(([, t]) => t === Tile.DamagedTrace) ??
          throw_();

        const candidates = board.computeCandidates(point);
        for (const candidate of candidates.values()) {
          const snapshot = board.snapshot();
          board.setPoint(point, candidate);
          yield { board };
          snapshot.rollback();
        }
      },
    },
    {},
  );

  return computePrintTime(solution.tiles);
};

await run(import.meta, { part1, part2 });
