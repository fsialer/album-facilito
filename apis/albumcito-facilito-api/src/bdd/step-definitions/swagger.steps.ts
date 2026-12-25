import { Given, When, Then } from '@cucumber/cucumber';
import { Test } from '@nestjs/testing';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from '../../app.module.js';
import { strict as assert } from 'node:assert';

let document: ReturnType<typeof SwaggerModule.createDocument> | null = null;
let paths: Record<string, unknown> = {};
let schemas: Record<string, unknown> = {};

Given('the Swagger documentation is configured', async () => {
  const moduleRef = await Test.createTestingModule({
    imports: [AppModule],
  }).compile();

  const app = moduleRef.createNestApplication();
  const config = new DocumentBuilder()
    .setTitle('Albumcito Facilito API')
    .setDescription('API for Cody\'s sticker album collection.')
    .setVersion('1.0.0')
    .addCookieAuth('token')
    .build();

  document = SwaggerModule.createDocument(app, config);
  paths = document?.paths ?? {};
  schemas = document?.components?.schemas ?? {};

  await app.close();
});

When('I inspect the Swagger document', () => {
  // The document is already loaded in the Given step; nothing to fetch here.
});

Then('the path {string} should be documented', (path: string) => {
  assert.ok(
    paths[path],
    `expected path "${path}" to be documented in the Swagger document`,
  );
});

Then('the schema {string} should be defined', (schema: string) => {
  assert.ok(
    schemas[schema],
    `expected schema "${schema}" to be defined in the Swagger document`,
  );
});
