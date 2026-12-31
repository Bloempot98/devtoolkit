import { createHash } from "node:crypto";

export function generateHash(input, algorithm = "sha256") {
  if (typeof input !== "string") {
    throw new TypeError("Input must be a string");
  }

  const supportedAlgorithms = ["sha256", "sha512"];

  if (!supportedAlgorithms.includes(algorithm)) {
    throw new Error(
      "Unsupported algorithm. Use sha256 or sha512."
    );
  }

  return createHash(algorithm)
    .update(input, "utf8")
    .digest("hex");
}
