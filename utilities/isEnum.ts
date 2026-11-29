export type Enum = Record<string, string | number>;

export const isEnum = <E extends Enum>(
  enumObject: E,
  value: unknown,
): value is E[keyof E] => Object.values<unknown>(enumObject).includes(value);
