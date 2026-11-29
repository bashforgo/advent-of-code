import { md5 } from "@utilities/md5.ts";
import { run } from "@utilities/solution.ts";

export const part1 = (input: string) => {
  for (let i = 0; ; i++) {
    const hash = md5(`${input.trim()}${String(i)}`);
    if (hash.startsWith("0".repeat(5))) return i;
  }
};

export const part2 = (input: string) => {
  for (let i = 0; ; i++) {
    const hash = md5(`${input.trim()}${String(i)}`);
    if (hash.startsWith("0".repeat(6))) return i;
  }
};

await run(import.meta, { part1, part2 });
