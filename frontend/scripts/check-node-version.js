export function isSupportedNodeVersion(version) {
  const [major, minor] = version.split('.').map(Number);
  return (major === 22 && minor >= 18) || major === 24 || major >= 26;
}

if (!isSupportedNodeVersion(process.versions.node)) {
  console.error(
    `CloudShell frontend requires Node ^22.18.0, ^24.0.0, or >=26.0.0. Current: ${process.version}`,
  );
  process.exitCode = 1;
}
