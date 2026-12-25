import { Test } from '@nestjs/testing';
import { AppModule } from './app.module.js';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { strict as assert } from 'node:assert';

describe('Swagger OpenAPI documentation', () => {
  it('generates a Swagger document documenting all API endpoints', async () => {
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

    const document = SwaggerModule.createDocument(app, config);
    const paths = document.paths ?? {};

    // Albums
    assert.ok(paths['/albums'], 'GET /albums should be documented');
    assert.ok(paths['/albums/top-stickers'], 'GET /albums/top-stickers should be documented');
    assert.ok(paths['/albums/random-sticker'], 'GET /albums/random-sticker should be documented');
    assert.ok(paths['/albums/top-liked-albums'], 'GET /albums/top-liked-albums should be documented');
    assert.ok(paths['/albums/{id}'], 'GET /albums/{id} should be documented');
    assert.ok(paths['/albums/{id}/stickers'], 'GET /albums/{id}/stickers should be documented');
    assert.ok(paths['/albums/{id}/like'], 'POST /albums/{id}/like should be documented');
    assert.ok(paths['/albums/{id}/unlike'], 'POST /albums/{id}/unlike should be documented');
    assert.ok(
      paths['/albums/{id}/stickers/{stickerId}/like'],
      'POST /albums/{id}/stickers/{stickerId}/like should be documented',
    );
    assert.ok(
      paths['/albums/{id}/stickers/{stickerId}/unlike'],
      'POST /albums/{id}/stickers/{stickerId}/unlike should be documented',
    );

    // Auth
    assert.ok(paths['/auth/signup'], 'POST /auth/signup should be documented');
    assert.ok(paths['/auth/login'], 'POST /auth/login should be documented');
    assert.ok(paths['/auth/logout'], 'POST /auth/logout should be documented');
    assert.ok(paths['/auth/me'], 'GET /auth/me should be documented');

    // Collections
    assert.ok(paths['/collections/me'], 'GET /collections/me should be documented');
    assert.ok(
      paths['/collections/me/onboarding'],
      'GET /collections/me/onboarding should be documented',
    );
    assert.ok(
      paths['/collections/me/stickers'],
      'POST /collections/me/stickers should be documented',
    );

    // App root
    assert.ok(paths['/'], 'GET / should be documented');

    // Components (schemas) should include the key DTOs
    const schemas = document.components?.schemas ?? {};
    assert.ok(schemas.Album, 'Album schema should be generated');
    assert.ok(schemas.Sticker, 'Sticker schema should be generated');
    assert.ok(schemas.CreateUserDto, 'CreateUserDto schema should be generated');
    assert.ok(schemas.LoginDto, 'LoginDto schema should be generated');
    assert.ok(schemas.User, 'User schema should be generated');
    assert.ok(schemas.AddStickerDto, 'AddStickerDto schema should be generated');

    await app.close();
  });
});
