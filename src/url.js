export function encodeURL(input) {
  if (typeof input !== "string") {
    throw new TypeError("Input must be a string");
  }

  return encodeURIComponent(input);
}

export function decodeURL(input) {
  if (typeof input !== "string") {
    throw new TypeError("Input must be a string");
  }

  try {
    return decodeURIComponent(input);
  } catch {
    throw new Error("Invalid URL-encoded input");
  }
}
