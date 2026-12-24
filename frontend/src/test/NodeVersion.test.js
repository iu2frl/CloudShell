import { describe, expect, it } from 'vitest';
import { isSupportedNodeVersion } from '../../scripts/check-node-version.js';

describe('Node version requirement', () => {
  it.each([
    ['22.17.0', false],
    ['22.18.0', true],
    ['23.0.0', false],
    ['24.0.0', true],
    ['25.0.0', false],
    ['26.0.0', true],
  ])('checks Node %s', (version, supported) => {
    expect(isSupportedNodeVersion(version)).toBe(supported);
  });
});
