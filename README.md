# DevToolkit

Lightweight utilities for everyday developer workflows.

DevToolkit is an open-source JavaScript utility library designed to simplify common programming tasks. It provides a collection of reusable functions for JSON processing, Base64 encoding, UUID generation, and timestamp conversion.

## Features

- **JSON Utilities** – Format and validate JSON strings.
- **Base64 Utilities** – Encode and decode Base64 strings.
- **UUID Generator** – Generate unique UUIDs.
- **Timestamp Converter** – Convert Unix timestamps into ISO 8601 date strings.

## Installation

Clone the repository:

```bash
git clone https://github.com/YOUR-USERNAME/devtoolkit.git
cd devtoolkit
```

Install dependencies (none required):

```bash
npm install
```

## Usage

Import the utilities into your JavaScript project:

```javascript
import {
  formatJSON,
  validateJSON,
  encodeBase64,
  decodeBase64,
  generateUUID,
  convertTimestamp
} from "./src/index.js";
```

### Format JSON

```javascript
const result = formatJSON('{"hello":"world"}');
console.log(result);
```

### Validate JSON

```javascript
console.log(validateJSON('{"valid":true}'));
```

### Base64

```javascript
const encoded = encodeBase64("Hello world");
const decoded = decodeBase64(encoded);
```

### Generate UUID

```javascript
console.log(generateUUID());
```

### Convert timestamp

```javascript
console.log(convertTimestamp(0));
```

## Running Tests

Run the automated test suite:

```bash
npm test
```

## Contributing

Contributions, suggestions, and bug reports are welcome.

Please open an issue before submitting major changes.

## License

This project is licensed under the MIT License.
