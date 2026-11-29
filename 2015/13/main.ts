import { maxOf, permutations, slidingWindows, sumOf } from "@std/collections";
import { identity } from "@utilities/identity.ts";
import { ObjectMap } from "@utilities/ObjectMap.ts";
import { run } from "@utilities/solution.ts";
import { throw_ } from "@utilities/throw.ts";

const parseHappinessIndex = (input: string) => {
  const lines = input.trim().split("\n");
  return ObjectMap.from(
    lines.map((line) => {
      const [, a, gainOrLose, amount, b] =
        line.match(
          /(\w+) would (gain|lose) (\d+) happiness units by sitting next to (\w+)/,
        ) ?? throw_();
      return [
        [a, b],
        Number(amount) * (gainOrLose === "gain" ? 1 : -1),
      ] as const;
    }),
  );
};
type HappinessIndex = ReturnType<typeof parseHappinessIndex>;

const getAttendees = (happinessIndex: HappinessIndex) =>
  new Set(happinessIndex.keys().flatMap(identity));

const calculateHappiness = (
  happinessIndex: HappinessIndex,
  seating: string[],
) => {
  const neighbors = slidingWindows(seating, 2).concat([
    [seating.at(-1) ?? throw_(), seating.at(0) ?? throw_()],
  ]) as [string, string][];

  return sumOf(
    neighbors,
    ([a, b]) =>
      (happinessIndex.get([a, b]) ?? 0) + (happinessIndex.get([b, a]) ?? 0),
  );
};

export const part1 = (input: string) => {
  const happinessIndex = parseHappinessIndex(input);
  const attendees = getAttendees(happinessIndex);
  const [firstAttendee, ...rest] = [...attendees];
  const seatings = permutations(rest).map((x) => [firstAttendee, ...x]);
  const maxHappiness = maxOf(seatings, (s) =>
    calculateHappiness(happinessIndex, s),
  );
  return maxHappiness;
};

export const part2 = (input: string) => {
  const happinessIndex = parseHappinessIndex(input);
  const attendees = getAttendees(happinessIndex);
  const seatings = permutations(attendees).map((x) => ["Me", ...x]);
  const maxHappiness = maxOf(seatings, (s) =>
    calculateHappiness(happinessIndex, s),
  );
  return maxHappiness;
};

await run(import.meta, { part1, part2 });
