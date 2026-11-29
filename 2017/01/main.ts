import { sumOf } from "@std/collections";
import { run } from "@utilities/solution.ts";

export const part1 = (input: string) => {
  const captcha = input.trim();
  const circularCaptcha = `${captcha}${captcha[0]}`;
  return sumOf(circularCaptcha.matchAll(/(\d)(?=\1)/g), ([, digit]) =>
    Number(digit),
  );
};

export const part2 = (input: string) => {
  const captcha = input.trim();
  const halfLength = captcha.length / 2;
  const oneHalfCaptcha = `${captcha}${captcha.slice(0, halfLength)}`;
  const regExp = new RegExp(`(\\d)(?=.{${String(halfLength - 1)}}\\1)`, "g");
  return sumOf(oneHalfCaptcha.matchAll(regExp), ([, digit]) => Number(digit));
};

await run(import.meta, { part1, part2 });
