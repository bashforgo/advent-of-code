import { run } from "@utilities/solution.ts";

const walk = (obj: unknown, cb: (value: unknown) => boolean) => {
  if (!cb(obj)) return;

  if (typeof obj === "object") {
    if (Array.isArray(obj)) {
      for (const value of obj) {
        walk(value, cb);
      }
    } else if (obj != null) {
      for (const value of Object.values(obj)) {
        walk(value, cb);
      }
    }
  }
};

export const part1 = (input: string) => {
  const obj: unknown = JSON.parse(input);
  let sum = 0;
  walk(obj, (value) => {
    if (typeof value === "number") {
      sum += value;
    }
    return true;
  });
  return sum;
};

export const part2 = (input: string) => {
  const obj: unknown = JSON.parse(input);
  let sum = 0;
  walk(obj, (value) => {
    const shouldIgnore =
      typeof value === "object" &&
      value !== null &&
      !Array.isArray(value) &&
      Object.values(value).includes("red");
    if (shouldIgnore) return false;

    if (typeof value === "number") {
      sum += value;
    }
    return true;
  });
  return sum;
};

await run(import.meta, { part1, part2 });
