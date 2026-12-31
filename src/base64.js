export function encodeBase64(input) {
  return Buffer.from(input, "utf8").toString("base64");
}

export function decodeBase64(input) {
  return Buffer.from(input, "base64").toString("utf8");
}
