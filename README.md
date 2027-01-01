
# DevToolkit

Lightweight utilities for everyday developer workflows.

DevToolkit is an open-source Node.js utility library designed to simplify common development tasks with small, reusable functions.

## Features

- **JSON utilities:** Format and validate JSON data.
- **Base64 utilities:** Encode and decode Base64 strings.
- **UUID generation:** Generate unique UUIDs.
- **Timestamp conversion:** Convert Unix timestamps into ISO 8601 dates.
- **URL utilities:** Encode and decode URL components.
- **Hash generation:** Generate SHA-256 and SHA-512 hashes.
- **Environment information:** Retrieve Node.js version, operating system and CPU architecture.

## Requirements

- Node.js 18 or newer.

## Installation

Clone the repository:

```bash
git clone https://github.com/Bloempot98/devtoolkit.git
cd devtoolkit
```

## Usage

Import the utilities from the library:

```js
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
} from "./src/index.js";
```

### JSON

```js
const formatted = formatJSON('{"name":"DevToolkit"}');
console.log(formatted);

console.log(validateJSON('{"name":"DevToolkit"}'));
```

### Base64

```js
const encoded = encodeBase64("Hello world");
console.log(encoded);

console.log(decodeBase64(encoded));
```

### UUID

```js
console.log(generateUUID());
```

### Timestamp

```js
console.log(convertTimestamp(1700000000, "seconds"));
```

### URL

```js
const encodedURL = encodeURL("Hello world!");
console.log(encodedURL);

console.log(decodeURL(encodedURL));
```

### Hash generation

```js
console.log(generateHash("Hello world!"));
console.log(generateHash("Hello world!", "sha512"));
```

### Environment information

```js
console.log(getEnvironmentInfo());
```

## Running tests

Run the test suite with:

```bash
npm test
```

## Project structure

```text
devtoolkit/
├── src/
│   ├── index.js
│   ├── json.js
│   ├── base64.js
│   ├── uuid.js
│   ├── timestamp.js
│   ├── url.js
│   ├── hash.js
│   └── environment.js
├── tests/
│   └── utilities.test.js
├── examples/
│   └── basic-usage.js
├── .github/
│   ├── ISSUE_TEMPLATE/
│   └── workflows/
├── package.json
├── README.md
├── CONTRIBUTING.md
├── CHANGELOG.md
└── LICENSE
```

## Contributing

Contributions are welcome! Please read [CONTRIBUTING.md](CONTRIBUTING.md) before submitting a pull request.

## License

This project is licensed under the MIT License. See [LICENSE](LICENSE) for details.
