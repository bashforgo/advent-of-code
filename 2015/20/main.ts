import { sumOf } from "@std/collections";
import { run } from "@utilities/solution.ts";

const parseTarget = (input: string) => Number(input.trim());

export function* divisorsOf(n: number) {
  for (let i = 1; i <= Math.sqrt(n); i++) {
    if (n % i !== 0) continue;
    yield i;
  }
  for (let i = Math.floor(Math.sqrt(n)); i >= 1; i--) {
    if (n % i !== 0) continue;
    if (i * i === n) continue;
    yield n / i;
  }
}

export const part1 = (input: string) => {
  const target = parseTarget(input);
  for (let house = 1; ; house++) {
    const presents = sumOf(divisorsOf(house), (x) => x * 10);
    if (presents >= target) return house;
  }
};

export const part2 = (input: string) => {
  const target = parseTarget(input);
  for (let house = 1; ; house++) {
    const presents = sumOf(
      divisorsOf(house).filter((x) => house / x <= 50),
      (x) => x * 11,
    );
    if (presents >= target) return house;
  }
};

await run(import.meta, { part1, part2 });
