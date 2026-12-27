import { beforeEach, describe, expect, test } from "bun:test";
import { UnionFind } from "./UnionFind.ts";

const [A, B, C, D] = ["A", "B", "C", "D"];

describe("UnionFind", () => {
  let uf: UnionFind<string>;

  beforeEach(() => {
    uf = new UnionFind();
  });

  test("basic merge", () => {
    uf.union(A, B);
    expect(uf.isConnected(A, B)).toBeTrue();
    expect(uf.size).toBe(2);
  });

  test("union status", () => {
    let didMerge = uf.union(A, B);
    expect(didMerge).toBeTrue();
    didMerge = uf.union(B, C);
    expect(didMerge).toBeTrue();
    didMerge = uf.union(A, C);
    expect(didMerge).toBeFalse();
  });

  test("reflexivity", () => {
    uf.find(A);
    expect(uf.isConnected(A, A)).toBeTrue();
    expect(uf.union(A, A)).toBeFalse();
  });

  test("symmetry", () => {
    uf.union(A, B);
    expect(uf.isConnected(B, A)).toBeTrue();
  });

  test("transitivity", () => {
    uf.union(A, B);
    uf.union(B, C);
    expect(uf.isConnected(A, C)).toBeTrue();
  });

  test("idempotency", () => {
    uf.union(A, B);
    uf.union(A, B);
    expect(uf.size).toBe(2);
  });

  test("disjoint", () => {
    uf.union(A, B);
    uf.union(C, D);
    expect(uf.isConnected(A, C)).toBeFalse();
  });

  test("merging", () => {
    uf.union(A, B);
    uf.union(C, D);
    uf.union(B, D);
    expect(uf.isConnected(A, C)).toBeTrue();
  });

  test("components", () => {
    uf.union(A, B);
    uf.union(C, D);
    expect(uf.components().values().toArray()).toEqual([
      [A, B],
      [C, D],
    ]);
  });

  test("size", () => {
    uf.union(A, B);
    uf.union(B, C);
    uf.add(D);
    expect(uf.sizeOf(C)).toBe(3);
    expect(uf.size).toBe(4);
  });

  test("undo", () => {
    uf.union(A, B);
    uf.union(C, D);
    uf.union(B, D);
    expect(uf.isConnected(A, C)).toBeTrue();
    uf.undo();
    expect(uf.isConnected(A, C)).toBeFalse();
    uf.undo();
    expect(uf.isConnected(C, D)).toBeFalse();
    uf.undo();
    expect(uf.isConnected(A, B)).toBeFalse();
  });

  test("snapshot & rollback", () => {
    uf.union(A, B);
    const snapshot = uf.snapshot();
    uf.union(C, D);
    uf.union(B, D);
    snapshot.rollback();
    expect(uf.isConnected(A, B)).toBeTrue();
    expect(uf.isConnected(A, C)).toBeFalse();
    expect(uf.isConnected(C, D)).toBeFalse();
  });
});
