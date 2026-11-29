import { test as bunTest } from "bun:test";

/**
 * `bun:test`'s `test`, but a no-op outside of `bun test`, so solutions can
 * keep inline tests next to the code and still be run with `bun <file>`.
 * (`bun test` sets `NODE_ENV=test`.)
 */
export const test = (name: string, fn: () => void | Promise<unknown>) => {
  if (process.env.NODE_ENV === "test") bunTest(name, fn);
};
