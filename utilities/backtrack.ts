export interface Problem<P, C> {
  root(p: P): C;
  reject(p: P, c: C): boolean;
  accept(p: P, c: C): boolean;
  extensions(p: P, c: C): Iterable<C>;
}

export function backtrack<P, C>(problem: Problem<P, C>, p: P) {
  return inner(p, problem.root(p));

  function* inner(p: P, c: C): Generator<C> {
    if (problem.reject(p, c)) return;
    if (problem.accept(p, c)) yield c;

    for (const extension of problem.extensions(p, c)) {
      yield* inner(p, extension);
    }
  }
}
