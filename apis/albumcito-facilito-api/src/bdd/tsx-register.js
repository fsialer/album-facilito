// Register tsx so Cucumber can load TypeScript support code under ESM.
// See https://cucumber.io/docs/cucumber/javascript-api/
import { register } from 'tsx/esm/api';

register();
