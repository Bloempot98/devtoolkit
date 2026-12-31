import {
  formatJSON,
  validateJSON,
  encodeBase64,
  decodeBase64,
  generateUUID,
  convertTimestamp
} from "../src/index.js";

console.log("JSON:");
console.log(formatJSON('{"hello":"world"}'));

console.log("\nValidation:");
console.log(validateJSON('{"valid":true}'));

console.log("\nBase64:");
const encoded = encodeBase64("Hello world");
console.log(encoded);
console.log(decodeBase64(encoded));

console.log("\nUUID:");
console.log(generateUUID());

console.log("\nTimestamp:");
console.log(convertTimestamp(1700000000));
