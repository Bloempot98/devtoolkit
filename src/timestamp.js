export function convertTimestamp(timestamp, unit = "auto") {
  const value = Number(timestamp);

  if (!Number.isFinite(value)) {
    throw new Error("Invalid timestamp");
  }

  let milliseconds;

  if (unit === "seconds") {
    milliseconds = value * 1000;
  } else if (unit === "milliseconds") {
    milliseconds = value;
  } else if (unit === "auto") {
    milliseconds = Math.abs(value) < 1e11
      ? value * 1000
      : value;
  } else {
    throw new Error("Unit must be seconds, milliseconds, or auto");
  }

  const date = new Date(milliseconds);

  if (!Number.isFinite(date.getTime())) {
    throw new Error("Timestamp is outside the supported date range");
  }

  return date.toISOString();
}
