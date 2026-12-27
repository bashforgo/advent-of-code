import { ObjectMap } from "./ObjectMap.ts";
import { throw_ } from "./throw.ts";

interface UnionOp<T> {
  x: T;
  y: T;
}
const NoOp = Symbol("NoOp");
type Op<T> = UnionOp<T> | typeof NoOp;

export class UnionFind<T> {
  #parent = new ObjectMap<T, T>();
  #size = new ObjectMap<T, number>();
  #history: Op<T>[] = [];

  has(value: T): boolean {
    return this.#parent.has(value);
  }

  add(value: T) {
    if (this.has(value)) return;

    this.#parent.set(value, value);
    this.#size.set(value, 1);
  }

  find(value: T): T {
    this.add(value);

    const parent = this.#parent.get(value) ?? throw_();
    return value === parent ? value : this.find(parent);
  }

  union(x: T, y: T) {
    x = this.find(x);
    y = this.find(y);

    if (x === y) {
      this.#history.push(NoOp);
      return false;
    }

    let xSize = this.#size.get(x) ?? throw_();
    let ySize = this.#size.get(y) ?? throw_();
    if (xSize < ySize) {
      [x, y] = [y, x];
      [xSize, ySize] = [ySize, xSize];
    }

    this.#parent.set(y, x);
    this.#size.set(x, xSize + ySize);
    this.#history.push({ x, y });

    return true;
  }

  isConnected(x: T, y: T) {
    return this.find(x) === this.find(y);
  }

  get size() {
    return this.#parent.size;
  }

  components() {
    return Map.groupBy(this.#parent.keys(), (k) => this.find(k));
  }

  sizeOf(x: T) {
    x = this.find(x);
    return this.#size.get(x) ?? throw_();
  }

  snapshot() {
    const snapshot = this.#history.length;
    return {
      rollback: () => {
        while (this.#history.length > snapshot) {
          this.undo();
        }
      },
    };
  }

  undo() {
    const op = this.#history.pop() ?? NoOp;
    if (op === NoOp) return;

    const { x, y } = op;

    this.#parent.set(y, y);

    const xSize = this.#size.get(x) ?? throw_();
    const ySize = this.#size.get(y) ?? throw_();
    this.#size.set(x, xSize - ySize);
  }
}
