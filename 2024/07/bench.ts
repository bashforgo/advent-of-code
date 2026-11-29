import { randomIntegerBetween } from "@std/random";
import { bench, run } from "mitata";

const getBenchData = () => {
  const right = randomIntegerBetween(1, 99_999_999_999);
  const rightLength = Math.floor(Math.log10(right)) + 1;
  const left = randomIntegerBetween(0, 1) === 1
    ? Number(String(right).slice(-1 * randomIntegerBetween(1, rightLength)))
    : randomIntegerBetween(1, 99_999_999_999);
  return { left, right };
};

bench("string concatenate reversal", function* () {
  yield {
    [0]: getBenchData,
    bench: ({ left, right }: ReturnType<typeof getBenchData>) => {
      for (let i = 0; i < 1_000_000; i++) {
        const leftString = String(left);
        const rightString = String(right);
        const _result = leftString.endsWith(rightString)
          ? Number(leftString.slice(0, -rightString.length))
          : NaN;
      }
    },
  };
});

bench("math concatenate reversal", function* () {
  yield {
    [0]: getBenchData,
    bench: ({ left, right }: ReturnType<typeof getBenchData>) => {
      for (let i = 0; i < 1_000_000; i++) {
        const rightLength = Math.floor(Math.log10(right)) + 1;
        const divisor = Math.pow(10, rightLength);
        const _result = left % divisor === right
          ? Math.floor(left / divisor)
          : NaN;
      }
    },
  };
});

await run();
