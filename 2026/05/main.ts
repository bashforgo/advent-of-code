import { unreachable } from "@std/assert";
import { sumOf } from "@std/collections";
import { dijkstras } from "@utilities/dijkstras";
import { identity } from "@utilities/identity";
import { range } from "@utilities/range";
import { run } from "@utilities/solution.ts";
import { throw_ } from "@utilities/throw";

export const parseInput = (input: string) => {
  const buttons = input.trim().split(" ").map(parseButton);
  return { buttons };
};

export enum ButtonOperation {
  Append = "Append",
  Multiply = "Multiply",
  Divide = "Divide",
  Replace = "Replace",
  Octal = "Octal",
  Backspace = "Backspace",
}

type Button =
  | {
      operation: ButtonOperation.Append;
      source: string;
      value: number;
    }
  | {
      operation: ButtonOperation.Multiply;
      source: string;
      value: number;
    }
  | {
      operation: ButtonOperation.Divide;
      source: string;
      value: number;
    }
  | {
      operation: ButtonOperation.Replace;
      source: string;
      from: number;
      to: number;
    }
  | {
      operation: ButtonOperation.Octal;
      source: string;
    }
  | {
      operation: ButtonOperation.Backspace;
      source: string;
    };

const BUTTON_REGEXP =
  /^\[((?<append>\d+)|(?<multiply>\*\d+)|(?<divide>\/\d+)|(?<replace>\d+->\d+)|(?<octal>oct)|(?<backspace>bksp))\]$/;
const parseButton = (button: string): Button => {
  const match = button.match(BUTTON_REGEXP) ?? throw_();

  switch (true) {
    case match.groups?.append != null: {
      return {
        operation: ButtonOperation.Append,
        source: button,
        value: Number(match.groups.append),
      };
    }

    case match.groups?.multiply != null: {
      return {
        operation: ButtonOperation.Multiply,
        source: button,
        value: Number(match.groups.multiply.slice(1)),
      };
    }

    case match.groups?.divide != null: {
      return {
        operation: ButtonOperation.Divide,
        source: button,
        value: Number(match.groups.divide.slice(1)),
      };
    }

    case match.groups?.replace != null: {
      const [from, to] = match.groups.replace.split("->").map(Number);
      return {
        operation: ButtonOperation.Replace,
        source: button,
        from,
        to,
      };
    }

    case match.groups?.octal != null: {
      return {
        operation: ButtonOperation.Octal,
        source: button,
      };
    }

    case match.groups?.backspace != null: {
      return {
        operation: ButtonOperation.Backspace,
        source: button,
      };
    }

    default: {
      unreachable();
    }
  }
};

export function* iterate<T>(alphabet: T[]): Generator<T[]> {
  for (const n of range(1, Infinity)) {
    yield* addNSymbols(n);
  }

  function* addNSymbols(n: number, ...symbols: T[]): Generator<T[]> {
    if (n === 0) {
      yield symbols;
      return;
    }

    for (const symbol of alphabet) {
      yield* addNSymbols(n - 1, ...symbols, symbol);
    }
  }
}

export const fancyMicrowave = (buttonPresses: Button[], initialValue = 0) => {
  let value = initialValue;

  for (const button of buttonPresses) {
    const candidateValue = apply(button);
    value = candidateValue > 9999 ? value : candidateValue;
  }

  return value;

  function apply(button: Button) {
    switch (button.operation) {
      case ButtonOperation.Append: {
        return Number(`${String(value)}${String(button.value)}`);
      }

      case ButtonOperation.Multiply: {
        return value * button.value;
      }

      case ButtonOperation.Divide: {
        return Math.floor(value / button.value);
      }

      case ButtonOperation.Replace: {
        return Number(
          String(value).replaceAll(String(button.from), String(button.to)),
        );
      }

      case ButtonOperation.Octal: {
        return Number(value.toString(8));
      }

      case ButtonOperation.Backspace: {
        return Math.floor(value / 10);
      }

      default: {
        unreachable();
      }
    }
  }
};

export const part1 = (input: string) => {
  const { buttons } = parseInput(input);

  const reachableNumbers = new Set<number>();

  for (const buttonSequence of iterate(buttons)) {
    if (buttonSequence.length > 3) break;

    reachableNumbers.add(fancyMicrowave(buttonSequence));
  }

  return sumOf(reachableNumbers, identity);
};

export const part2 = (input: string) => {
  const { buttons } = parseInput(input);

  interface State {
    value: number;
  }
  const result = dijkstras<State>(
    { value: 0 },
    function* (state) {
      for (const button of buttons) {
        const nextValue = fancyMicrowave([button], state.value);
        if (state.value === nextValue) continue;
        yield { value: nextValue };
      }
    },
    () => 1,
  );

  return sumOf(result.distances.keys(), (state) => state.value);
};

await run(import.meta, { part1, part2 });
