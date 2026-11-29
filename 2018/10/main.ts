import { maxOf, minOf } from "@std/collections";
import { addPoints } from "@utilities/grid/addPoints.ts";
import { getManhattanDistance } from "@utilities/grid/getManhattanDistance.ts";
import { makeGrid } from "@utilities/grid/makeGrid.ts";
import { multiplyPoint } from "@utilities/grid/multiplyPoint.ts";
import { Point, point } from "@utilities/grid/Point.ts";
import { identity } from "@utilities/identity.ts";
import { meanBy } from "@utilities/meanBy.ts";
import { ObjectSet } from "@utilities/ObjectSet.ts";
import { run } from "@utilities/solution.ts";
import { standardDeviationBy } from "@utilities/standardDeviationBy.ts";
import { throw_ } from "@utilities/throw.ts";

interface Particle {
  position: Point;
  velocity: Point;
}

const parseParticles = (input: string) =>
  input
    .trim()
    .split("\n")
    .map((line) => {
      const [x, y, vx, vy] = (line.match(/-?\d+/g) ?? throw_()).map(Number);
      return {
        position: point(x, y),
        velocity: point(vx, vy),
      };
    });

const particlesToGrid = (particles: Particle[]) => {
  const points = ObjectSet.from(particles.map((p) => p.position));

  const minX = minOf(particles, (p) => p.position.x) ?? throw_();
  const maxX = maxOf(particles, (p) => p.position.x) ?? throw_();

  const minY = minOf(particles, (p) => p.position.y) ?? throw_();
  const maxY = maxOf(particles, (p) => p.position.y) ?? throw_();

  const width = maxX - minX + 1;
  const height = maxY - minY + 1;

  return makeGrid(width, height, ({ x, y }) =>
    points.has(point(x + minX, y + minY)) ? "#" : ".",
  );
};

const tick = (particles: Particle[], times = 1) => {
  return particles.map(({ position, velocity }) => ({
    position: addPoints(position, multiplyPoint(velocity, times)),
    velocity,
  }));
};

const computeParticleSpread = (particles: Particle[]) => {
  const meanPoint = point(
    meanBy(particles, (p) => p.position.x),
    meanBy(particles, (p) => p.position.y),
  );

  const distances = particles.map((p) =>
    getManhattanDistance(meanPoint, p.position),
  );

  return standardDeviationBy(distances, identity);
};

const INVPHI = (Math.sqrt(5) - 1) / 2;
const integerGoldenSectionSearch = (
  f: (x: number) => number,
  a: number,
  b: number,
) => {
  while (b - a > 2) {
    const c = Math.floor(b - (b - a) * INVPHI);
    const d = Math.ceil(a + (b - a) * INVPHI);
    if (f(c) < f(d)) {
      b = d;
    } else {
      a = c;
    }
  }

  return (a + b) / 2;
};

const findMinSpreadTime = (initialParticles: Particle[]) =>
  integerGoldenSectionSearch(
    (x) => computeParticleSpread(tick(initialParticles, x)),
    0,
    99_999,
  );

export const part1 = (input: string) => {
  const initialParticles = parseParticles(input);
  const minSpreadTime = findMinSpreadTime(initialParticles);
  const particles = tick(initialParticles, minSpreadTime);

  const grid = particlesToGrid(particles);
  return grid.map((row) => row.join("")).join("\n");
};

export const part2 = (input: string) => {
  const initialParticles = parseParticles(input);
  return findMinSpreadTime(initialParticles);
};

await run(import.meta, { part1, part2 });
