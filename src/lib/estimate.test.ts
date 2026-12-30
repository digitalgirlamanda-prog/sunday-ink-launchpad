import { it, expect } from "vitest";
import { estimate } from "./estimate";
it("uses 52 weeks and 12 months", () =>
  expect(estimate(5, 300, 20)).toEqual({ monthly: 1300, annual: 15600 }));
it("allows zero opportunities", () => {
  for (const [a, b, c] of [
    [0, 300, 20],
    [5, 0, 20],
    [5, 300, 0],
  ] as const)
    expect(estimate(a, b, c).annual).toBe(0);
});
it("handles full conversion at slider bounds", () =>
  expect(estimate(100, 5000, 100).annual).toBe(26000000));
