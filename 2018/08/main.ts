import { memoize } from "@std/cache";
import { sumOf } from "@std/collections";
import { identity } from "@utilities/identity.ts";
import { range } from "@utilities/range.ts";
import { run } from "@utilities/solution.ts";

interface Node {
  children: Node[];
  metadata: number[];
}

const parseNode = (licenseFile: number[]): Node => {
  const [quantityOfChildNodes, quantityOfMetadata] = licenseFile.splice(0, 2);

  const children =
    quantityOfChildNodes === 0
      ? []
      : range(1, quantityOfChildNodes)
          .map(() => parseNode(licenseFile))
          .toArray();

  const metadata = licenseFile.splice(0, quantityOfMetadata);

  return { children, metadata };
};

const parseRoot = (input: string) => {
  const licenseFile = input.trim().split(" ").map(Number);
  return parseNode([...licenseFile]);
};

function* allMetadata(node: Node): Generator<number> {
  yield* node.metadata;

  for (const child of node.children) {
    yield* allMetadata(child);
  }
}

export const part1 = (input: string) => {
  const root = parseRoot(input);
  return sumOf(allMetadata(root), identity);
};

const getValue = memoize((node: Node): number => {
  return node.children.length === 0
    ? sumOf(node.metadata, identity)
    : sumOf(
        node.metadata.map((ordinal) => {
          const index = ordinal - 1;
          const child = node.children.at(index);
          return child == null ? 0 : getValue(child);
        }),
        identity,
      );
});

export const part2 = (input: string) => {
  const root = parseRoot(input);
  return getValue(root);
};

await run(import.meta, { part1, part2 });
