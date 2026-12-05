import { dijkstras } from "@utilities/dijkstras.ts";
import { getNumberOfPaths, getPath } from "@utilities/paths.ts";
import { run } from "@utilities/solution.ts";

const OUT = "out";

const parseGraph = (input: string) => {
  const lines = input.trim().split("\n");

  return new Map(
    lines.map((line) => {
      const [from, connectionsString] = line.split(": ");
      const connections = connectionsString.split(" ");
      return [from, new Set(connections)];
    }),
  );
};

export const part1 = (input: string) => {
  const graph = parseGraph(input);
  const YOU = "you";

  const result = dijkstras(
    YOU,
    (node) => graph.get(node) ?? new Set(),
    () => 0,
  );
  return getNumberOfPaths(OUT, result.previous);
};

export const part2 = (input: string) => {
  const graph = parseGraph(input);
  const SVR = "svr";
  const DAC = "dac";
  const FFT = "fft";

  const fromSvr = dijkstras(
    SVR,
    (node) => graph.get(node) ?? new Set(),
    () => 0,
  );
  const fromDac = dijkstras(
    DAC,
    (node) => graph.get(node) ?? new Set(),
    () => 0,
  );
  const fromFft = dijkstras(
    FFT,
    (node) => graph.get(node) ?? new Set(),
    () => 0,
  );

  const isThereAPathFromFftToDac = getPath(DAC, fromFft.previous).length > 0;

  return isThereAPathFromFftToDac
    ? getNumberOfPaths(FFT, fromSvr.previous) *
        getNumberOfPaths(DAC, fromFft.previous) *
        getNumberOfPaths(OUT, fromDac.previous)
    : getNumberOfPaths(DAC, fromSvr.previous) *
        getNumberOfPaths(FFT, fromDac.previous) *
        getNumberOfPaths(OUT, fromFft.previous);
};

await run(import.meta, { part1, part2 });
