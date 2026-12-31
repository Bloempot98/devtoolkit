export function formatJSON(input, indentation = 2) {
  try {
    return JSON.stringify(JSON.parse(input), null, indentation);
  } catch (error) {
    throw new Error(`Invalid JSON: ${error.message}`);
  }
}

export function validateJSON(input) {
  try {
    JSON.parse(input);
    return { valid: true };
  } catch (error) {
    return { valid: false, error: error.message };
  }
}
