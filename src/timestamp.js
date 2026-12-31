export function convertTimestamp(timestamp) {
  const date = new Date(Number(timestamp));

  if (!Number.isFinite(date.getTime())) {
    throw new Error("Invalid timestamp");
  }

  return date.toISOString();
}
