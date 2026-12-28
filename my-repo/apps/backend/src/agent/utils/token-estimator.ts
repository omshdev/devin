export function estimateTokens(value: unknown): number {
  const serialized = JSON.stringify(value);

  return Math.ceil(serialized.length / 4);
}