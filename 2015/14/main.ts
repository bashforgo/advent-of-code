import { maxOf } from "@std/collections";
import { run } from "@utilities/solution.ts";
import { throw_ } from "@utilities/throw.ts";

const parseReindeers = (input: string) => {
  const lines = input.trim().split("\n");
  return lines.map((line) => {
    const [, name, flySpeed, flyTime, restTime] =
      line.match(
        /(\w+) can fly (\d+) km\/s for (\d+) seconds, but then must rest for (\d+) seconds\./,
      ) ?? throw_();
    return {
      name,
      flySpeed: Number(flySpeed),
      flyTime: Number(flyTime),
      restTime: Number(restTime),
    };
  });
};

interface Options {
  raceTime?: number;
}

export const part1 = (input: string, { raceTime = 2503 }: Options = {}) => {
  const reindeers = parseReindeers(input);
  return maxOf(reindeers, ({ flySpeed, flyTime, restTime }) => {
    const cycleTime = flyTime + restTime;
    const numberOfCycles = Math.floor(raceTime / cycleTime);
    const remainingTime = raceTime % cycleTime;
    return (
      numberOfCycles * flySpeed * flyTime +
      Math.min(flyTime, remainingTime) * flySpeed
    );
  });
};

export const part2 = (input: string, { raceTime = 2503 }: Options = {}) => {
  const reindeers = parseReindeers(input);
  interface ReindeerState {
    distance: number;
    isFlying: boolean;
    until: number;
    points: number;
  }
  const reindeerStates = new Map<string, ReindeerState>(
    reindeers.map(({ name, flyTime }) => [
      name,
      {
        distance: 0,
        isFlying: true,
        until: flyTime,
        points: 0,
      },
    ]),
  );

  let maxDistance = 0;
  for (let i = 1; i <= raceTime; i++) {
    for (const reindeer of reindeers) {
      const state = reindeerStates.get(reindeer.name) ?? throw_();
      if (state.isFlying) state.distance += reindeer.flySpeed;

      if (state.until === i) {
        state.isFlying = !state.isFlying;
        state.until += state.isFlying ? reindeer.flyTime : reindeer.restTime;
      }

      maxDistance = Math.max(maxDistance, state.distance);
    }
    for (const state of reindeerStates.values()) {
      if (state.distance === maxDistance) state.points++;
    }
  }

  return maxOf(reindeerStates.values(), ({ points }) => points);
};

await run(import.meta, { part1, part2 });
