import { partition, sumOf } from "@std/collections";
import { run } from "@utilities/solution.ts";

const hasAbba = (s: string) => {
  const abbaRegExp = /(.)(?!\1)(.)\2\1/g;
  return abbaRegExp.test(s);
};

const parseIp = (ip: string) => {
  const partsRegExp = /\[([^\]]+)\]|([^[\]]+)/g;
  return ip
    .matchAll(partsRegExp)
    .map(([, hypernet, supernet]): [isHypernet: boolean, part: string] =>
      hypernet == null ? [false, supernet] : [true, hypernet],
    );
};

export const part1 = (input: string) => {
  const ips = input.trim().split("\n");
  return sumOf(ips, (ip) => {
    const [hypernetParts, supernetParts] = partition(
      parseIp(ip),
      ([isHypernet]) => isHypernet,
    ).map((parts) => parts.map(([, part]) => part));
    const hasTls = supernetParts.some(hasAbba) && !hypernetParts.some(hasAbba);
    return hasTls ? 1 : 0;
  });
};

const getAbas = (s: string) => {
  const abaRegExp = /(.)(?=(?!\1)(.)\1)/g;
  return new Set(s.matchAll(abaRegExp).map(([, a, b]) => `${a}${b}${a}`));
};

const abaToBab = (aba: string) => {
  const [a, b] = aba;
  return `${b}${a}${b}`;
};

export const part2 = (input: string) => {
  const ips = input.trim().split("\n");
  return sumOf(ips, (ip) => {
    const [hypernetParts, supernetParts] = partition(
      parseIp(ip),
      ([isHypernet]) => isHypernet,
    ).map((parts) => parts.map(([, part]) => part));

    const abas = supernetParts.reduce(
      (abas, part) => abas.union(getAbas(part)),
      new Set<string>(),
    );

    const hasSsl = abas
      .values()
      .some((aba) =>
        hypernetParts.some((part) => part.includes(abaToBab(aba))),
      );
    return hasSsl ? 1 : 0;
  });
};

await run(import.meta, { part1, part2 });
