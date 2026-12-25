// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { loadConfiguration, loadSupport, runCucumber } from '@cucumber/cucumber/api';

describe('BDD — swagger feature (Gherkin)', () => {
  it('passes the Gherkin swagger feature', async () => {
    const { runConfiguration } = await loadConfiguration();
    const support = await loadSupport(runConfiguration);
    const result = await runCucumber({ ...runConfiguration, support });
    expect(result.success).toBe(true);
  });
});
