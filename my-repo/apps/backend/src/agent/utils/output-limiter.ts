interface LimitedOutput {
  output: string;
  truncated: boolean;
  originalBytes: number;
}

export function limitOutput(
  value: string,
  maxBytes = 12_000
): LimitedOutput {
  const originalBytes = Buffer.byteLength(value, "utf8");

  if (originalBytes <= maxBytes) {
    return {
      output: value,
      truncated: false,
      originalBytes,
    };
  }

  let output = "";
  let bytes = 0;

  for (const character of value) {
    const size = Buffer.byteLength(character, "utf8");

    if (bytes + size > maxBytes) break;

    output += character;
    bytes += size;
  }

  return {
    output: output + "\n\n[Output truncated. Retrieve the remaining content using smaller ranges.]",
    truncated: true,
    originalBytes,
  };
}