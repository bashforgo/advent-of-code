import { unreachable } from "@std/assert";
import { DoublyLinkedList } from "@utilities/DoublyLinkedList.ts";
import { range } from "@utilities/range.ts";
import { run } from "@utilities/solution.ts";
import { throw_ } from "@utilities/throw.ts";

// eslint-disable-next-line @typescript-eslint/no-unused-vars -- kept for debugging
const generalCaseJosephusSolver = (n: number, k: number): number => {
  if (n === 1) return 0;
  if (1 < n && n < k) return (generalCaseJosephusSolver(n - 1, k) + k) % n;
  if (k <= n) {
    const nDivK = Math.floor(n / k);
    const recursive = generalCaseJosephusSolver(n - nDivK, k);
    const nModK = n % k;

    return recursive < nModK
      ? recursive - nModK + n
      : Math.floor((k * (recursive - nModK)) / (k - 1));
  }
  unreachable();
};

export const part1 = (input: string) => {
  const numberOfElves = Number(input.trim());
  let i = 1;
  const elves = new Set(range(1, numberOfElves));
  while (elves.size > 1) {
    for (const elf of elves) {
      if (i % 2 === 0) {
        elves.delete(elf);
      }
      i++;
    }
  }

  const [winningElf] = elves;
  return winningElf;
};

export const part2 = (input: string) => {
  const numberOfElves = Number(input.trim());
  const left = new DoublyLinkedList<number>();
  const right = new DoublyLinkedList<number>();

  for (const i of range(1, numberOfElves)) {
    if (i < numberOfElves / 2) {
      left.push(i);
    } else {
      right.push(i);
    }
  }

  let numberOfElvesLeft = numberOfElves;
  while (true) {
    if (left.size > right.size) {
      left.pop();
    } else {
      right.shift();
    }

    numberOfElvesLeft--;
    if (numberOfElvesLeft === 1) break;

    left.push((right.shift() ?? throw_()).value);
    right.push((left.shift() ?? throw_()).value);
  }

  const [winningElf] = [...left, ...right];
  return winningElf;
};

await run(import.meta, { part1, part2 });
