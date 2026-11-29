import { unreachable } from "@std/assert";
import { zip } from "@std/collections";
import { DoublyLinkedList } from "@utilities/DoublyLinkedList.ts";
import { run } from "@utilities/solution.ts";
import { throw_ } from "@utilities/throw.ts";

function* produceRecipes() {
  const list = new DoublyLinkedList<number>();
  let elf1 = list.push(3);
  let elf2 = list.push(7);

  while (true) {
    const newRecipe = elf1.value + elf2.value;
    if (newRecipe >= 10) {
      list.push(1);
      list.push(newRecipe % 10);
    } else {
      list.push(newRecipe);
    }
    [elf1] = list
      .clockwiseCircle(elf1)
      .drop(1 + elf1.value)
      .take(1);
    [elf2] = list
      .clockwiseCircle(elf2)
      .drop(1 + elf2.value)
      .take(1);
    yield list;
  }
}

export const scoresOf10RecipesAfterN = (n: number) => {
  const list = produceRecipes().find((list) => list.size >= n + 10) ?? throw_();
  const walkBackBy = list.size - n - 1;
  const [firstScoringNode] = list.nodesReverse().drop(walkBackBy).take(1);
  return list
    .nodes(firstScoringNode)
    .take(10)
    .map((node) => node.value)
    .toArray();
};

export const part1 = (input: string) => {
  const numberOfRecipes = Number(input.trim());
  return scoresOf10RecipesAfterN(numberOfRecipes).join("");
};

export const findIndexOfPattern = (pattern: string) => {
  const reversePattern = pattern.split("").reverse().map(Number);

  for (const list of produceRecipes()) {
    const [last, secondToLast] = list.nodesReverse();

    if (last.value === reversePattern[0]) {
      const values = list
        .valuesReverse(last)
        .take(reversePattern.length)
        .toArray();
      const matches = zip(values, reversePattern).every(([a, b]) => a === b);
      if (matches) {
        return {
          list,
          index: list.size - reversePattern.length,
        };
      }
    } else if (secondToLast.value === reversePattern[0]) {
      const values = list
        .valuesReverse(secondToLast)
        .take(reversePattern.length)
        .toArray();
      const matches = zip(values, reversePattern).every(([a, b]) => a === b);
      if (matches) {
        return {
          list,
          index: list.size - reversePattern.length - 1,
        };
      }
    }
  }

  unreachable();
};

export const part2 = (input: string) => {
  return findIndexOfPattern(input.trim()).index;
};

await run(import.meta, { part1, part2 });
