import { unreachable } from "@std/assert";
import { sumOf } from "@std/collections";
import { Rectangle } from "@utilities/grid/Rectangle.ts";
import { makeGrid } from "@utilities/grid/makeGrid.ts";
import { subGrid } from "@utilities/grid/subGrid.ts";
import { run } from "@utilities/solution.ts";

const [width, height] = [1000, 1000];

interface Claim extends Rectangle {
  id: number;
}

const parseClaims = (input: string) =>
  input
    .trim()
    .split("\n")
    .map((line): Claim => {
      const [, id, x, y, width, height] =
        line.match(/#(\d+) @ (\d+),(\d+): (\d+)x(\d+)/) ?? unreachable();
      return {
        id: Number(id),
        x: Number(x),
        y: Number(y),
        width: Number(width),
        height: Number(height),
      };
    });

const makeClaimGrid = (claims: Claim[]) => {
  const grid = makeGrid(width, height, () => new Set<number>());

  for (const claim of claims) {
    for (const claimedBy of subGrid(grid, claim).flat()) {
      claimedBy.add(claim.id);
    }
  }

  return grid;
};

export const part1 = (input: string) => {
  const grid = makeClaimGrid(parseClaims(input));
  return sumOf(grid.flat(), (x) => (x.size > 1 ? 1 : 0));
};

export const part2 = (input: string) => {
  const claims = parseClaims(input);
  const grid = makeClaimGrid(claims);
  const nonOverlappingClaimIds = new Set(claims.map((x) => x.id));
  for (const claimedBy of grid.flat()) {
    if (claimedBy.size > 1) {
      for (const claimId of claimedBy) {
        nonOverlappingClaimIds.delete(claimId);
      }
    }
  }

  console.assert(
    nonOverlappingClaimIds.size === 1,
    "Expected one non-overlapping claim",
  );

  const [nonOverlappingClaimId] = nonOverlappingClaimIds;
  return nonOverlappingClaimId;
};

await run(import.meta, { part1, part2 });
