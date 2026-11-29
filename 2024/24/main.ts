import { run } from "@utilities/solution.ts";
import { throw_ } from "@utilities/throw.ts";
import { toEnum } from "@utilities/toEnum.ts";

enum Operator {
  AND = "AND",
  OR = "OR",
  XOR = "XOR",
}

interface Gate {
  readonly left: string;
  readonly operator: Operator;
  readonly right: string;
  readonly output: string;
}

const parseInput = (input: string) => {
  const [wiresString, gatesString] = input.split("\n\n");
  const inputWires = wiresString
    .trim()
    .split("\n")
    .map((line) => {
      const [, id, value] = line.match(/(\w+): (\d+)/) ?? throw_();
      return [id, Number(value)] as const;
    });

  const gates = gatesString
    .trim()
    .split("\n")
    .map((line) => {
      const [, left, operator, right, output] =
        line.match(/(\w+) (AND|OR|XOR) (\w+) -> (\w+)/) ?? throw_();
      return { left, operator: toEnum(Operator, operator), right, output };
    });

  return { inputWires, gates };
};

const simulate = (inputWires: (readonly [string, number])[], gates: Gate[]) => {
  const gatesByOutput = new Map(
    gates.map((gate) => [gate.output, gate]),
  ) as ReadonlyMap<string, Gate>;

  const gateWires = new Set(
    gates.flatMap((gate) => [gate.left, gate.right, gate.output]),
  );
  const wireMap = new Map([
    ...gateWires.values().map((wire) => [wire, null] as const),
    ...inputWires,
  ]);

  function getWireValue(wire: string): number {
    const maybeValue = wireMap.get(wire);
    return maybeValue ?? computeGate(gatesByOutput.get(wire) ?? throw_());
  }

  function computeGate(gate: Gate): number {
    const leftValue = getWireValue(gate.left);
    const rightValue = getWireValue(gate.right);
    let result: number;
    switch (gate.operator) {
      case Operator.AND:
        result = leftValue & rightValue;
        break;
      case Operator.OR:
        result = leftValue | rightValue;
        break;
      case Operator.XOR:
        result = leftValue ^ rightValue;
        break;
    }
    wireMap.set(gate.output, result);
    return result;
  }

  /** The number formed by the wires that start with `prefix`. */
  const getNumber = (prefix: string) => {
    const wires = wireMap.keys().filter((id) => id.startsWith(prefix));
    return parseInt(
      [...wires]
        .sort()
        .reverse()
        .map((id) => getWireValue(id))
        .join(""),
      2,
    );
  };

  return { getNumber };
};

export const part1 = (input: string) => {
  const { inputWires, gates } = parseInput(input);
  const { getNumber } = simulate(inputWires, gates);
  return getNumber("z");
};

// eslint-disable-next-line @typescript-eslint/no-unused-vars -- kept for debugging
const diagramViaMermaid = (
  inputWires: (readonly [string, number])[],
  gates: Gate[],
) => {
  const ZWNJ = "\u200C";
  const getShape = (operator: Operator) => {
    switch (operator) {
      case Operator.AND:
        return `{ shape: delay, label: "${ZWNJ}" }`;
      case Operator.OR:
        return `{ shape: odd, label: "${ZWNJ}" }`;
      case Operator.XOR:
        return `{ shape: lin-rect, label: "${ZWNJ}" }`;
    }
  };

  return `\
flowchart LR

${inputWires.map(([id, value]) => `${id}("${String(value)}")`).join("\n")}

${gates
  .toSorted((a, b) => a.operator.localeCompare(b.operator))
  .map(
    ({ left, operator, right, output }) =>
      `\
_${output}@${getShape(operator)}
${left}@{ shape: f-circ } -- ${left} --> _${output}
${right}@{ shape: f-circ } -- ${right} --> _${output}
_${output} --> ${output}
`,
  )
  .join("\n")}
`;
};
/**
 * Found by hand, by inspecting the circuit (an adder) drawn by
 * `diagramViaMermaid`, so this only works for my puzzle input.
 */
const swappedOutputs = [
  ["z10", "gpr"],
  ["z33", "ghp"],
  ["krs", "cpm"],
  ["nks", "z21"],
] as const;

export const part2 = (input: string) => {
  const { inputWires, gates } = parseInput(input);

  for (const [a, b] of swappedOutputs) {
    const gateA = gates.find((gate) => gate.output === a) ?? throw_();
    const gateB = gates.find((gate) => gate.output === b) ?? throw_();
    Object.assign(gateA, { output: b });
    Object.assign(gateB, { output: a });
  }

  const { getNumber } = simulate(inputWires, gates);
  const xy = getNumber("x") + getNumber("y");
  const z = getNumber("z");
  if (xy !== z) throw new Error(`x + y = ${String(xy)}, but z = ${String(z)}`);

  return swappedOutputs.flat().sort().join(",");
};

await run(import.meta, { part1, part2 });
