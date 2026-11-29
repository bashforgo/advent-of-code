import { fetchAdventOfCode } from "@utilities/fetchAdventOfCode.ts";

export const getInput = async (year: number, day: number): Promise<string> => {
  try {
    return await readCache(year, day);
  } catch {
    // ignored
  }

  const input = await fetchInput(year, day);

  try {
    await writeCache(year, day, input);
  } catch (error) {
    console.error("Failed to write cache:", error);
  }

  return input;
};

const fetchInput = async (year: number, day: number) => {
  const response = await fetchAdventOfCode(
    `/${String(year)}/day/${String(day)}/input`,
  );
  if (!response.ok) {
    throw new Error(`Failed to fetch input: ${String(response.status)}`, {
      cause: await response.text(),
    });
  }
  return await response.text();
};

const getCachePath = (year: number, day: number): string => {
  const zeroPaddedDay = String(day).padStart(2, "0");
  return `.cache/${String(year)}-${zeroPaddedDay}.txt`;
};

const readCache = async (year: number, day: number) => {
  const file = Bun.file(getCachePath(year, day));
  if (!(await file.exists())) throw new Error("Not cached");
  return await file.text();
};

const writeCache = async (year: number, day: number, input: string) => {
  // Bun.write creates missing parent directories.
  await Bun.write(getCachePath(year, day), input);
};
