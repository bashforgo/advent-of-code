import { associateBy, sumOf } from "@std/collections";
import { identity } from "@utilities/identity.ts";
import { range } from "@utilities/range.ts";
import { run } from "@utilities/solution.ts";
import { throw_ } from "@utilities/throw.ts";

interface Rule {
  state: string;
  when0: {
    write: number;
    move: number;
    nextState: string;
  };
  when1: {
    write: number;
    move: number;
    nextState: string;
  };
}

const parseBlueprint = (input: string) => {
  const [initialInstructions, ...rulesStrings] = input.trim().split("\n\n");
  const [, initialState] =
    initialInstructions.match(/Begin in state (\w)./) ?? throw_();
  const [, stepsString] =
    initialInstructions.match(/after (\d+) steps./) ?? throw_();
  const steps = Number(stepsString);

  const rules: Rule[] = rulesStrings.map((ruleString) => {
    const [
      state,
      ,
      when0Write,
      when0Move,
      when0NextState,
      ,
      when1Write,
      when1Move,
      when1NextState,
    ] = ruleString.split("\n");
    return {
      state: (state.match(/In state (\w):/) ?? throw_())[1],
      when0: {
        write: Number(
          (when0Write.match(/Write the value (\d)./) ?? throw_())[1],
        ),
        move: when0Move.includes("right") ? 1 : -1,
        nextState: (when0NextState.match(/Continue with state (\w)./) ??
          throw_())[1],
      },
      when1: {
        write: Number(
          (when1Write.match(/Write the value (\d)./) ?? throw_())[1],
        ),
        move: when1Move.includes("right") ? 1 : -1,
        nextState: (when1NextState.match(/Continue with state (\w)./) ??
          throw_())[1],
      },
    };
  });

  const rulesByState = associateBy(rules, (rule) => rule.state);

  return { initialState, steps, rulesByState };
};

export const part1 = (input: string) => {
  const { initialState, steps, rulesByState } = parseBlueprint(input);
  const tape = new Map<number, number>();
  let cursor = 0;
  let state = initialState;
  for (const _ of range(1, steps)) {
    const rule = rulesByState[state];
    const current = tape.get(cursor) ?? 0;
    const { write, move, nextState } = current === 0 ? rule.when0 : rule.when1;
    tape.set(cursor, write);
    cursor += move;
    state = nextState;
  }
  return sumOf(tape.values(), identity);
};

// Day 25 has no part 2.

await run(import.meta, { part1 });
