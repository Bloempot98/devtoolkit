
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

console.log("=== DevToolkit Examples ===");

// JSON utilities
console.log("\nJSON:");
const json = '{"name":"DevToolkit","version":"1.0.0"}';
console.log(formatJSON(json));
console.log(validateJSON(json));

// Base64 utilities
console.log("\nBase64:");
const encoded = encodeBase64("Hello DevToolkit!");
console.log("Encoded:", encoded);
console.log("Decoded:", decodeBase64(encoded));

// UUID generation
console.log("\nUUID:");
console.log(generateUUID());

// Timestamp conversion
console.log("\nTimestamp:");
console.log(convertTimestamp(1700000000, "seconds"));

// URL utilities
console.log("\nURL:");
const url = encodeURL("Hello DevToolkit!");
console.log("Encoded:", url);
console.log("Decoded:", decodeURL(url));

// Hash generation
console.log("\nHash:");
console.log(generateHash("Hello DevToolkit!"));

// Environment information
console.log("\nEnvironment:");
console.log(getEnvironmentInfo());
