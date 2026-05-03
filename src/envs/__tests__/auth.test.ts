// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const clearSessionEnv = () => {
  delete process.env.AUTH_SESSION_EXPIRES_IN;
  delete process.env.AUTH_SESSION_UPDATE_AGE;
};

beforeEach(() => {
  vi.resetModules();
  clearSessionEnv();
});

afterEach(() => {
  vi.resetModules();
  clearSessionEnv();
});

describe('getAuthConfig', () => {
  it('should parse Better Auth session duration variables as seconds', async () => {
    process.env.AUTH_SESSION_EXPIRES_IN = '2592000';
    process.env.AUTH_SESSION_UPDATE_AGE = '86400';

    const { getAuthConfig } = await import('../auth');
    const config = getAuthConfig();

    expect(config.AUTH_SESSION_EXPIRES_IN).toBe(2_592_000);
    expect(config.AUTH_SESSION_UPDATE_AGE).toBe(86_400);
  });

  it('should leave Better Auth session duration variables undefined by default', async () => {
    const { getAuthConfig } = await import('../auth');
    const config = getAuthConfig();

    expect(config.AUTH_SESSION_EXPIRES_IN).toBeUndefined();
    expect(config.AUTH_SESSION_UPDATE_AGE).toBeUndefined();
  });
});
