import { maxOf, sumOf } from "@std/collections";
import { ObjectSet } from "@utilities/ObjectSet.ts";
import { run } from "@utilities/solution.ts";

interface Component {
  a: number;
  b: number;
}

const parseComponents = (input: string): Component[] =>
  input
    .trim()
    .split("\n")
    .map((line) => {
      const [a, b] = line.split("/").map(Number);
      return { a, b };
    });

const groupComponentsByPort = (components: Component[]) => {
  const componentsByPort = new Map<number, Component[]>();
  for (const component of components) {
    const aGroup = componentsByPort.get(component.a) ?? [];
    aGroup.push(component);
    componentsByPort.set(component.a, aGroup);

    const bGroup = componentsByPort.get(component.b) ?? [];
    bGroup.push(component);
    componentsByPort.set(component.b, bGroup);
  }
  return componentsByPort;
};

function* bridges(
  componentsByPort: Map<number, Component[]>,
  currentPort: number,
  availableComponents: ObjectSet<Component>,
): Generator<Component[]> {
  const availableComponentsForPort =
    componentsByPort
      .get(currentPort)
      ?.filter((component) => availableComponents.has(component)) ?? [];
  for (const component of availableComponentsForPort) {
    const nextPort = component.a === currentPort ? component.b : component.a;
    const nextAvailableComponents = availableComponents.without(component);

    let hasMore = false;
    for (const bridge of bridges(
      componentsByPort,
      nextPort,
      nextAvailableComponents,
    )) {
      hasMore = true;
      yield [component, ...bridge];
    }

    if (!hasMore) yield [component];
  }
}

const getBridges = (input: string) => {
  const components = parseComponents(input);
  const componentsByPort = groupComponentsByPort(components);
  return [...bridges(componentsByPort, 0, ObjectSet.from(components))];
};

export const part1 = (input: string) => {
  const bridgesArray = getBridges(input);
  return maxOf(bridgesArray, (bridge) => sumOf(bridge, ({ a, b }) => a + b));
};

export const part2 = (input: string) => {
  const bridgesArray = getBridges(input);
  const maxLength = maxOf(bridgesArray, (bridge) => bridge.length);
  return maxOf(
    bridgesArray.filter((bridge) => bridge.length === maxLength),
    (bridge) => sumOf(bridge, ({ a, b }) => a + b),
  );
};

await run(import.meta, { part1, part2 });
