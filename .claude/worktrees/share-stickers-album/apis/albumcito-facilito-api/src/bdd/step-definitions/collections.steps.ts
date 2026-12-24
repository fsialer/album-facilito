import { Given, When, Then } from '@cucumber/cucumber';
import { Request, Response } from 'express';
import { CollectionsController } from '../../collections/collections.controller.js';
import { CollectionsService } from '../../collections/collections.service.js';
import { AlbumsService } from '../../albums/albums.service.js';
import { AuthController } from '../../auth/auth.controller.js';
import { AuthService } from '../../auth/auth.service.js';
import { UsersService } from '../../users/users.service.js';
import { strict as assert } from 'node:assert';

let collectionsController: CollectionsController;
let response: unknown = null;
let statusCode = 200;
let token: string | null = null;
let cookieSet: string | null = null;

function mockReq(cookies?: Record<string, string>) {
  return { cookies } as unknown as Request;
}

function mockRes() {
  return {
    cookie(_name: string, value: string, _options?: unknown) {
      cookieSet = value;
    },
    clearCookie(_name: string, _options?: unknown) {},
    status(code: number) {
      statusCode = code;
      return this;
    },
  } as unknown as Response;
}

Given('the collections API is running', () => {
  const albumsService = new AlbumsService();
  const usersService = new UsersService();
  const collectionsService = new CollectionsService(albumsService, usersService);
  collectionsController = new CollectionsController(collectionsService);
  response = null;
  statusCode = 200;
  token = null;
  cookieSet = null;
});

Given('I am authenticated as {string}', async (email: string) => {
  const usersService = new UsersService();
  try {
    await usersService.create({ email, name: 'Cody', password: 'secret123' });
  } catch {
    // User may already exist (module-level store is shared across instances) — that's fine.
  }
  const authService = new AuthService(usersService);
  const authController = new AuthController(authService);
  const res = mockRes();
  try {
    await authController.signup(
      { name: 'Cody', email, password: 'secret123' },
      res as unknown as Response,
    );
  } catch {
    // User may already exist — log in to obtain a cookie.
    try {
      await authController.login({ email, password: 'secret123' }, res as unknown as Response);
    } catch {
      // Ignore; token stays null.
    }
  }
  token = cookieSet ?? null;
});

Given('I already own sticker {int}', async (stickerId: number) => {
  assert.ok(collectionsController, 'the collections API is not running');
  assert.ok(token, 'no authenticated user');
  try {
    await collectionsController.add(mockReq({ token }), { stickerId });
  } catch {
    // Already owned — that is the state we want.
  }
});

When('I request my owned stickers without a token', async () => {
  assert.ok(collectionsController, 'the collections API is not running');
  try {
    response = await collectionsController.mine(mockReq({}));
    statusCode = 200;
  } catch (e) {
    response = e;
    statusCode = (e as { status?: number })?.status ?? 500;
  }
});

When('I request my owned stickers', async () => {
  assert.ok(collectionsController, 'the collections API is not running');
  assert.ok(token, 'no authenticated user');
  try {
    response = await collectionsController.mine(mockReq({ token }));
    statusCode = 200;
  } catch (e) {
    response = e;
    statusCode = (e as { status?: number })?.status ?? 500;
  }
});

When('I add sticker {int} to my collection', async (stickerId: number) => {
  assert.ok(collectionsController, 'the collections API is not running');
  assert.ok(token, 'no authenticated user');
  try {
    response = await collectionsController.add(mockReq({ token }), { stickerId });
    statusCode = 200;
  } catch (e) {
    response = e;
    statusCode = (e as { status?: number })?.status ?? 500;
  }
});

When('I request my onboarding status', async () => {
  assert.ok(collectionsController, 'the collections API is not running');
  assert.ok(token, 'no authenticated user');
  try {
    response = await collectionsController.onboarding(mockReq({ token }));
    statusCode = 200;
  } catch (e) {
    response = e;
    statusCode = (e as { status?: number })?.status ?? 500;
  }
});

When('I request my onboarding status without a token', async () => {
  assert.ok(collectionsController, 'the collections API is not running');
  try {
    response = await collectionsController.onboarding(mockReq({}));
    statusCode = 200;
  } catch (e) {
    response = e;
    statusCode = (e as { status?: number })?.status ?? 500;
  }
});

Then('sticker {int} is in my collection', (stickerId: number) => {
  const body = response as { stickers: { id: number }[] } | undefined;
  assert.ok(
    body?.stickers.some((sticker) => sticker.id === stickerId),
    `expected sticker ${stickerId} to be in the collection`,
  );
});

Then('my onboarding field is false', () => {
  const body = response as { onboarding: boolean | null } | undefined;
  assert.strictEqual(body?.onboarding, false, 'expected onboarding to be false');
});

Then('my onboarding completed at is null', () => {
  const body = response as { onboardingCompletedAt: number | null } | undefined;
  assert.strictEqual(body?.onboardingCompletedAt, null, 'expected onboardingCompletedAt to be null');
});

Then('my onboarding completed at is not null', () => {
  const body = response as { onboardingCompletedAt: number | null } | undefined;
  assert.ok(body?.onboardingCompletedAt !== null, 'expected onboardingCompletedAt to be set');
});

Then('my onboarding duration is greater than or equal to 0', () => {
  const body = response as { durationMs: number | null } | undefined;
  assert.ok(body?.durationMs !== null, 'expected durationMs to be set');
  assert.ok(body?.durationMs !== null && body!.durationMs >= 0, `expected durationMs >= 0, got ${body?.durationMs}`);
});

Then('the response status is {int}', (expected: number) => {
  assert.strictEqual(statusCode, expected, `expected status ${expected}`);
});
