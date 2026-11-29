import { md5 } from "@utilities/md5.ts";
import { range } from "@utilities/range.ts";
import { run } from "@utilities/solution.ts";

export const part1 = (input: string) => {
  const doorId = input.trim();
  let password = "";
  for (const i of range(0, Infinity)) {
    const hash = md5(`${doorId}${String(i)}`);

    if (!hash.startsWith("00000")) continue;

    password = `${password}${hash[5]}`;
    if (password.length >= 8) break;
  }
  return password;
};

export const part2 = (input: string) => {
  const doorId = input.trim();
  const PLACEHOLDER = "_";

  let password = PLACEHOLDER.repeat(8);
  for (const i of range(0, Infinity)) {
    const hash = md5(`${doorId}${String(i)}`);

    if (!hash.startsWith("00000")) continue;

    const position = Number(hash[5]);
    if (Number.isNaN(position)) continue;
    if (position > 7) continue;
    if (password[position] !== PLACEHOLDER) continue;

    password = `${password.slice(0, position)}${hash[6]}${password.slice(
      position + 1,
    )}`;
    if (!password.includes(PLACEHOLDER)) break;
  }
  return password;
};

await run(import.meta, { part1, part2 });
