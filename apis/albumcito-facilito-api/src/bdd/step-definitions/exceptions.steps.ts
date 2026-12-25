import { Given, When, Then } from '@cucumber/cucumber';
import { Response } from 'express';
import { validate } from 'class-validator';
import { strict as assert } from 'node:assert';
import { AuthController } from '../../auth/auth.controller.js';
import { AuthService } from '../../auth/auth.service.js';
import { UsersService } from '../../users/users.service.js';
import { CollectionsController } from '../../collections/collections.controller.js';
import { CollectionsService } from '../../collections/collections.service.js';
import { AlbumsService } from '../../albums/albums.service.js';
import { AlbumsController } from '../../albums/albums.controller.js';
import { AddStickerDto } from '../../collections/collection.dto.js';

let response: unknown = null;
let statusCode = 200;

function mockRes() {
  return {
    cookie() {},
    clearCookie() {},
    status() {
      return this;
    },
  } as unknown as Response;
}

Given('the exceptions API is running', () => {
  response = null;
  statusCode = 200;
});

When(
  'I attempt to log in with email {string} and password {string}',
  async (email: string, password: string) => {
    const usersService = new UsersService();
    const authController = new AuthController(new AuthService(usersService));
    try {
      await authController.login({ email, password }, mockRes());
      statusCode = 200;
    } catch (e) {
      response = e;
      statusCode = (e as { status?: number })?.status ?? 500;
    }
  },
);

When('I add sticker {int} that I already own', async (stickerId: number) => {
  const albumsService = new AlbumsService();
  const usersService = new UsersService();
  const collectionsService = new CollectionsService(albumsService, usersService);
  const collectionsController = new CollectionsController(collectionsService);
  const user = await usersService
    .create({
      email: `dup-${Date.now()}@example.com`,
      name: 'Cody',
      password: 'secret123',
    })
    .catch(() => null);
  assert.ok(user, 'setup: could not create user');
  try {
    await collectionsController.add(user!.id, { stickerId });
    await collectionsController.add(user!.id, { stickerId });
    statusCode = 200;
  } catch (e) {
    response = e;
    statusCode = (e as { status?: number })?.status ?? 500;
  }
});

When('I add sticker {int} that does not exist', async (stickerId: number) => {
  const albumsService = new AlbumsService();
  const usersService = new UsersService();
  const collectionsService = new CollectionsService(albumsService, usersService);
  const collectionsController = new CollectionsController(collectionsService);
  const user = await usersService
    .create({
      email: `missing-${Date.now()}@example.com`,
      name: 'Cody',
      password: 'secret123',
    })
    .catch(() => null);
  assert.ok(user, 'setup: could not create user');
  try {
    await collectionsController.add(user!.id, { stickerId });
    statusCode = 200;
  } catch (e) {
    response = e;
    statusCode = (e as { status?: number })?.status ?? 500;
  }
});

When('I like album {int} that does not exist', (albumId: number) => {
  const albumsController = new AlbumsController(new AlbumsService());
  try {
    albumsController.likeAlbum(String(albumId));
    statusCode = 200;
  } catch (e) {
    response = e;
    statusCode = (e as { status?: number })?.status ?? 500;
  }
});

When(
  'I request onboarding status for user {string} that does not exist',
  (userId: string) => {
    const albumsService = new AlbumsService();
    const usersService = new UsersService();
    const collectionsService = new CollectionsService(albumsService, usersService);
    const collectionsController = new CollectionsController(collectionsService);
    try {
      collectionsController.onboarding(userId);
      statusCode = 200;
    } catch (e) {
      response = e;
      statusCode = (e as { status?: number })?.status ?? 500;
    }
  },
);

When('I submit stickerId {string} for validation', async (raw: string) => {
  const dto = Object.assign(new AddStickerDto(), { stickerId: Number(raw) });
  const errors = await validate(dto);
  response = { errors };
  statusCode = errors.length ? 400 : 200;
});

Then('the exception response status is {int}', (expected: number) => {
  assert.strictEqual(statusCode, expected, `expected status ${expected}`);
});

Then('the exception response is an error', () => {
  assert.ok(
    response instanceof Error || (response as { message?: string })?.message,
    'expected an error response',
  );
});

Then('the validation errors include field {string}', (field: string) => {
  const body = response as { errors: { property: string }[] } | undefined;
  assert.ok(
    body?.errors?.some((error) => error.property === field),
    `expected validation errors to include field "${field}"`,
  );
});
