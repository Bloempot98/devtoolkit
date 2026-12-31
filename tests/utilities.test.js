import test from "node:test";
import assert from "node:assert/strict";

import {
  formatJSON,
  validateJSON,
  encodeBase64,
  decodeBase64,
  generateUUID,
  convertTimestamp
} from "../src/index.js";

test("formats valid JSON", () => {
  const result = formatJSON('{"hello":"world"}');
  assert.equal(result, '{\n  "hello": "world"\n}');
});

test("rejects invalid JSON", () => {
  assert.throws(() => formatJSON("{invalid}"));
});

test("validates JSON correctly", () => {
  assert.equal(validateJSON('{"valid":true}').valid, true);
  assert.equal(validateJSON("{invalid}").valid, false);
});

test("encodes and decodes Base64", () => {
  const encoded = encodeBase64("Hello world");
  assert.equal(decodeBase64(encoded), "Hello world");
});

test("generates valid UUIDs", () => {
  const uuid = generateUUID();
  assert.match(
    uuid,
    /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i
  );
});

test("converts timestamps to ISO dates", () => {
  assert.equal(
    convertTimestamp(0),
    "1970-01-01T00:00:00.000Z"
  );
});

test("rejects invalid timestamps", () => {
  assert.throws(() => convertTimestamp("invalid"));
});

test("rejects invalid Base64 input", () => {
  assert.throws(() => decodeBase64("not valid!"));
});

test("rejects non-string Base64 input", () => {
  assert.throws(() => encodeBase64(123));
  assert.throws(() => decodeBase64(123));
});

test("handles empty Base64 input", () => {
  assert.equal(encodeBase64(""), "");
  assert.equal(decodeBase64(""), "");
});

