export function encodeBase64(input) {
  if (typeof input !== "string") {
    throw new TypeError("Input must be a string");
  }

  return Buffer.from(input, "utf8").toString("base64");
}

export function decodeBase64(input) {
  if (typeof input !== "string") {
    throw new TypeError("Input must be a string");
  }

  const normalized = input.replace(/\s/g, "");

  if (
    normalized.length % 4 !== 0 ||
    !/^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(normalized)
  ) {
    throw new Error("Invalid Base64 input");
  }

  return Buffer.from(normalized, "base64").toString("utf8");
}
