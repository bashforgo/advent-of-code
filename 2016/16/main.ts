import { run } from "@utilities/solution.ts";

export const modifiedDragonCurve = (input: string) => {
  const a = input;
  let b = "";
  for (let i = a.length - 1; i >= 0; i--) {
    b = `${b}${a[i] === "0" ? "1" : "0"}`;
  }
  return `${a}0${b}`;
};

const generateData = (input: string, desiredLength: number) => {
  let data = input;
  while (data.length < desiredLength) {
    data = modifiedDragonCurve(data);
  }
  return data.slice(0, desiredLength);
};

export const calculateChecksum = (data: string): string => {
  let checksum = "";
  for (let i = 0; i < data.length; i += 2) {
    checksum += data[i] === data[i + 1] ? "1" : "0";
  }

  return checksum.length % 2 === 0 ? calculateChecksum(checksum) : checksum;
};

interface Options {
  diskLength?: number;
}

export const part1 = (input: string, { diskLength = 272 }: Options = {}) => {
  const data = generateData(input.trim(), diskLength);
  return calculateChecksum(data);
};

export const part2 = (
  input: string,
  { diskLength = 35651584 }: Options = {},
) => {
  const data = generateData(input.trim(), diskLength);
  return calculateChecksum(data);
};

await run(import.meta, { part1, part2 });
