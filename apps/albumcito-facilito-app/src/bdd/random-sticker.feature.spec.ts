// @vitest-environment node
// Cucumber's programmatic API loads TypeScript step definitions via tsx (which uses esbuild).
// esbuild's load-time TextEncoder invariant is broken under vitest's jsdom environment, so this
// spec runs in Node and we provide a jsdom DOM so React Testing Library can render.
import { JSDOM } from 'jsdom';
import { describe, expect, it } from 'vitest';
import { loadConfiguration, loadSupport, runCucumber } from '@cucumber/cucumber/api';

const dom = new JSDOM('<!DOCTYPE html><html><body></body></html>');
globalThis.window = dom.window;
globalThis.document = dom.window.document;
globalThis.HTMLElement = dom.window.HTMLElement;

describe('BDD — random sticker feature (Gherkin)', () => {
  it('passes the Gherkin random sticker feature', async () => {
    const { runConfiguration } = await loadConfiguration();
    const support = await loadSupport(runConfiguration);
    const result = await runCucumber({ ...runConfiguration, support });
    expect(result.success).toBe(true);
  });
});
