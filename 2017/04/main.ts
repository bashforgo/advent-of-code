import { run } from "@utilities/solution.ts";

export const part1 = (input: string) => {
  const passphrases = input.trim().split("\n");

  const isPassphraseValid = (passphrase: string) => {
    const words = passphrase.split(" ");
    const seen = new Set<string>();
    for (const word of words) {
      if (seen.has(word)) return false;
      seen.add(word);
    }
    return true;
  };

  return passphrases.filter((passphrase) => isPassphraseValid(passphrase))
    .length;
};

export const part2 = (input: string) => {
  const passphrases = input.trim().split("\n");

  const isPassphraseValid = (passphrase: string) => {
    const words = passphrase.split(" ");
    const seen = new Set<string>();
    for (const word of words) {
      const sortedWord = word.split("").sort().join("");
      if (seen.has(sortedWord)) return false;
      seen.add(sortedWord);
    }
    return true;
  };

  return passphrases.filter((passphrase) => isPassphraseValid(passphrase))
    .length;
};

await run(import.meta, { part1, part2 });
