// @vitest-environment node
// Cucumber's programmatic API loads TypeScript step definitions via tsx (which uses esbuild).
// esbuild's load-time TextEncoder invariant is broken under vitest's jsdom environment, so this
// spec runs in Node.
import { describe, expect, it } from 'vitest';
import { loadConfiguration, loadSupport, runCucumber } from '@cucumber/cucumber/api';

describe('BDD — collections feature (Gherkin)', () => {
  it('passes the Gherkin collections feature', async () => {
    const { runConfiguration } = await loadConfiguration();
    const support = await loadSupport(runConfiguration);
    const result = await runCucumber({ ...runConfiguration, support });
    expect(result.success).toBe(true);
  });
});
