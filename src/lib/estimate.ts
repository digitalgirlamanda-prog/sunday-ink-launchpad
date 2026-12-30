export function estimate(calls: number, value: number, conversion: number) {
  const annual = (calls * value * 52 * conversion) / 100;
  return { annual, monthly: annual / 12 };
}
