import { type Enum, isEnum } from "@utilities/isEnum.ts";
import { throw_ } from "@utilities/throw.ts";

export const toEnum = <E extends Enum>(
  enumObject: E,
  value: unknown,
): E[keyof E] => (isEnum(enumObject, value) ? value : throw_());
