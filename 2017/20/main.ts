import { minBy } from "@std/collections";
import { ObjectMap } from "@utilities/ObjectMap.ts";
import { ObjectSet } from "@utilities/ObjectSet.ts";
import { range } from "@utilities/range.ts";
import { run } from "@utilities/solution.ts";
import { throw_ } from "@utilities/throw.ts";

interface V3 {
  readonly x: number;
  readonly y: number;
  readonly z: number;
}

interface Particle {
  readonly p: V3;
  readonly v: V3;
  readonly a: V3;
}

const parseParticles = (input: string): Particle[] => {
  const lines = input.trim().split("\n");
  return lines.map((line) => {
    const [, px, py, pz, vx, vy, vz, ax, ay, az] = (
      line.match(
        /p=<(-?\d+),(-?\d+),(-?\d+)>, v=<(-?\d+),(-?\d+),(-?\d+)>, a=<(-?\d+),(-?\d+),(-?\d+)>/,
      ) ?? throw_()
    ).map(Number);
    return {
      p: { x: px, y: py, z: pz },
      v: { x: vx, y: vy, z: vz },
      a: { x: ax, y: ay, z: az },
    };
  });
};

const computeParticlePositionAtTime = (
  particle: Particle,
  time: number,
): V3 => {
  const { p, v, a } = particle;
  return {
    x: p.x + v.x * time + (a.x * time * (time + 1)) / 2,
    y: p.y + v.y * time + (a.y * time * (time + 1)) / 2,
    z: p.z + v.z * time + (a.z * time * (time + 1)) / 2,
  };
};

const getDistance = (v: V3): number =>
  Math.abs(v.x) + Math.abs(v.y) + Math.abs(v.z);

export const part1 = (input: string) => {
  const particles = parseParticles(input);
  const futureParticlePositions = particles.map((particle) => {
    return computeParticlePositionAtTime(particle, 999_999);
  });

  const [closestParticleId] =
    minBy(futureParticlePositions.entries(), ([, pos]) => getDistance(pos)) ??
    throw_();
  return closestParticleId;
};

export const part2 = (input: string) => {
  const particles = parseParticles(input);
  const particlesSet = ObjectSet.from(particles);

  for (const i of range(1, 999)) {
    const particlesByPosition = ObjectMap.groupBy(particlesSet, (p) =>
      computeParticlePositionAtTime(p, i),
    );
    for (const [, particles] of particlesByPosition) {
      if (particles.length > 1) {
        for (const particle of particles) {
          particlesSet.delete(particle);
        }
      }
    }
  }

  return particlesSet.size;
};

await run(import.meta, { part1, part2 });
