import { throw_ } from "@utilities/throw.ts";

// Bun loads `.env` automatically.
export const BASE_URL = "https://adventofcode.com";
export const ADVENT_OF_CODE_SESSION =
  Bun.env.ADVENT_OF_CODE_SESSION ??
  throw_("ADVENT_OF_CODE_SESSION is not defined");
