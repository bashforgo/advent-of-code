import { slidingWindows } from "@std/collections";
import { run } from "@utilities/solution.ts";

const parseMatrix = (input: string) =>
  input
    .trim()
    .split("\n")
    .map((line) => line.split(""));

function* iterate(matrix: string[][]) {
  yield* rows();
  yield* columns();
  yield* diagonals();

  function* rows() {
    for (const row of matrix) {
      yield row;
    }
  }

  function* columns() {
    for (let i = 0; i < matrix.length; i++) {
      const column = [];
      for (const row of matrix) {
        column.push(row[i]);
      }
      yield column;
    }
  }

  function* diagonals() {
    for (let i = 0; i < matrix.length; i++) {
      const diagonal = [];
      for (let j = 0; j <= i; j++) {
        diagonal.push(matrix[i - j][j]);
      }
      yield diagonal;
    }
    for (let i = 1; i < matrix.length; i++) {
      const diagonal = [];
      for (let j = 0; j < matrix.length - i; j++) {
        diagonal.push(matrix[matrix.length - j - 1][i + j]);
      }
      yield diagonal;
    }

    for (let i = matrix.length - 1; i >= 0; i--) {
      const diagonal = [];
      for (let j = 0; j < matrix.length - i; j++) {
        diagonal.push(matrix[i + j][j]);
      }
      yield diagonal;
    }
    for (let i = 1; i < matrix.length; i++) {
      const diagonal = [];
      for (let j = 0; j < matrix.length - i; j++) {
        diagonal.push(matrix[j][i + j]);
      }
      yield diagonal;
    }
  }
}

export const part1 = (input: string) => {
  const matrix = parseMatrix(input);
  const words = iterate(matrix)
    .flatMap((line) => slidingWindows(line, 4))
    .map((window) => window.join(""))
    .filter((word) => word === "XMAS" || word === "SAMX");
  return Array.from(words).length;
};

function* iterate3x3(matrix: string[][]) {
  for (let i = 0; i < matrix.length - 2; i++) {
    for (let j = 0; j < matrix.length - 2; j++) {
      const subMatrix = [
        matrix[i].slice(j, j + 3),
        matrix[i + 1].slice(j, j + 3),
        matrix[i + 2].slice(j, j + 3),
      ];
      yield subMatrix;
    }
  }
}

export const part2 = (input: string) => {
  const matrix = parseMatrix(input);
  const words = iterate3x3(matrix)
    .map((subMatrix) => subMatrix.flat().join(""))
    .filter(
      (word) =>
        /^(M...A...S|S...A...M)$/.test(word) &&
        /^(..M.A.S..|..S.A.M..)$/.test(word),
    );
  return Array.from(words).length;
};

await run(import.meta, { part1, part2 });
