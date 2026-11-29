import { maxOf, sumOf } from "@std/collections";
import { run } from "@utilities/solution.ts";
import { throw_ } from "@utilities/throw.ts";

const parseIngredients = (input: string) => {
  const lines = input.trim().split("\n");
  return new Map(
    lines.map((line) => {
      const [, name, capacity, durability, flavor, texture, calories] =
        line.match(
          /(\w+): capacity (-?\d+), durability (-?\d+), flavor (-?\d+), texture (-?\d+), calories (-?\d+)/,
        ) ?? throw_();
      return [
        name,
        {
          name,
          capacity: Number(capacity),
          durability: Number(durability),
          flavor: Number(flavor),
          texture: Number(texture),
          calories: Number(calories),
        },
      ];
    }),
  );
};
type Ingredients = ReturnType<typeof parseIngredients>;

const calculateScore = (
  ingredients: Ingredients,
  recipe: Map<string, number>,
) => {
  const capacityScore = sumOf(
    recipe,
    ([name, amount]) => amount * (ingredients.get(name) ?? throw_()).capacity,
  );
  const durabilityScore = sumOf(
    recipe,
    ([name, amount]) => amount * (ingredients.get(name) ?? throw_()).durability,
  );
  const flavorScore = sumOf(
    recipe,
    ([name, amount]) => amount * (ingredients.get(name) ?? throw_()).flavor,
  );
  const textureScore = sumOf(
    recipe,
    ([name, amount]) => amount * (ingredients.get(name) ?? throw_()).texture,
  );
  return (
    Math.max(0, capacityScore) *
    Math.max(0, durabilityScore) *
    Math.max(0, flavorScore) *
    Math.max(0, textureScore)
  );
};

const calculateCalories = (
  ingredients: Ingredients,
  recipe: Map<string, number>,
) => {
  return sumOf(
    recipe,
    ([name, amount]) => amount * (ingredients.get(name) ?? throw_()).calories,
  );
};

function* weakCompositionsOfLength(
  x: number,
  length: number,
): Generator<number[]> {
  if (length === 1) {
    yield [x];
    return;
  }

  for (let i = 0; i <= x; i++) {
    const recursive = weakCompositionsOfLength(x - i, length - 1);
    for (const rest of recursive) {
      yield [i, ...rest];
    }
  }
}

export const part1 = (input: string) => {
  const ingredients = parseIngredients(input);
  const allRecipes = weakCompositionsOfLength(100, ingredients.size).map(
    (amounts) =>
      new Map(ingredients.keys().map((name, i) => [name, amounts[i]])),
  );
  return maxOf(allRecipes, (r) => calculateScore(ingredients, r));
};

export const part2 = (input: string) => {
  const ingredients = parseIngredients(input);
  const allRecipes = weakCompositionsOfLength(100, ingredients.size)
    .map(
      (amounts) =>
        new Map(ingredients.keys().map((name, i) => [name, amounts[i]])),
    )
    .filter((r) => calculateCalories(ingredients, r) === 500);
  return maxOf(allRecipes, (r) => calculateScore(ingredients, r));
};

await run(import.meta, { part1, part2 });
