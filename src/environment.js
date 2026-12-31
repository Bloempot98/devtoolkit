export function getEnvironmentInfo() {
  return {
    nodeVersion: process.version,
    platform: process.platform,
    architecture: process.arch
  };
}
