import test from "node:test";
import assert from "node:assert/strict";

import {
  formatJSON,
  validateJSON,
  encodeBase64,
  decodeBase64,
  generateUUID,
  convertTimestamp,
  encodeURL,
  decodeURL,
  generateHash,
  getEnvironmentInfo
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

test("converts Unix timestamps in seconds", () => {
  assert.equal(
    convertTimestamp(1700000000, "seconds"),
    "2023-11-14T22:13:20.000Z"
  );
});

test("converts Unix timestamps in milliseconds", () => {
  assert.equal(
    convertTimestamp(1700000000000, "milliseconds"),
    "2023-11-14T22:13:20.000Z"
  );
});

test("automatically detects timestamp units", () => {
  assert.equal(
    convertTimestamp(1700000000),
    "2023-11-14T22:13:20.000Z"
  );
});

test("rejects unsupported timestamp units", () => {
  assert.throws(() => convertTimestamp(1700000000, "minutes"));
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

test("encodes URL strings", () => {
  assert.equal(
    encodeURL("hello world"),
    "hello%20world"
  );
});

test("decodes URL strings", () => {
  assert.equal(
    decodeURL("hello%20world"),
    "hello world"
  );
});

test("rejects invalid URL input", () => {
  assert.throws(() => decodeURL("%ZZ"));
});

test("rejects non-string URL input", () => {
  assert.throws(() => encodeURL(123));
  assert.throws(() => decodeURL(123));
});

test("generates SHA-256 hashes", () => {
  assert.equal(
    generateHash("hello"),
    "2cf24dba5fb0a30e26e83b2ac5b9e29e1b161e5c1fa7425e73043362938b9824"
  );
});

test("generates SHA-512 hashes", () => {
  const result = generateHash("hello", "sha512");

  assert.equal(result.length, 128);
  assert.match(result, /^[a-f0-9]{128}$/);
});

test("rejects unsupported hash algorithms", () => {
  assert.throws(() => generateHash("hello", "md5"));
});

test("rejects non-string hash input", () => {
  assert.throws(() => generateHash(123));
});

test("returns environment information", () => {
  const info = getEnvironmentInfo();

  assert.equal(typeof info.nodeVersion, "string");
  assert.equal(typeof info.platform, "string");
  assert.equal(typeof info.architecture, "string");
});

test("returns the current Node.js version", () => {
  const info = getEnvironmentInfo();

  assert.equal(info.nodeVersion, process.version);
});

test("returns the current platform and architecture", () => {
  const info = getEnvironmentInfo();

  assert.equal(info.platform, process.platform);
  assert.equal(info.architecture, process.arch);
});
