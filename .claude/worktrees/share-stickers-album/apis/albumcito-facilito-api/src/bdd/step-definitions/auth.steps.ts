import { Given, When, Then } from '@cucumber/cucumber';
import { Request, Response } from 'express';
import { AuthController } from '../../auth/auth.controller.js';
import { AuthService } from '../../auth/auth.service.js';
import { UsersService } from '../../users/users.service.js';
import { strict as assert } from 'node:assert';

let authController: AuthController;
let response: unknown = null;
let statusCode = 200;
let cookieSet: string | null = null;
let cookieCleared = false;

// In-memory mock Express request/response objects used by the controller.
function mockReq(cookies?: Record<string, string>) {
  return { cookies } as unknown as Request;
}

interface MockResponse {
  cookie(name: string, value: string, options?: unknown): void;
  clearCookie(name: string, options?: unknown): void;
  status(code: number): MockResponse;
  statusCode?: number;
}

function mockRes(): MockResponse {
  return {
    cookie(_name: string, value: string, _options?: unknown) {
      cookieSet = value;
    },
    clearCookie(_name: string, _options?: unknown) {
      cookieCleared = true;
    },
    status(code: number) {
      this.statusCode = code;
      return this;
    },
  };
}

Given('the auth API is running', () => {
  const usersService = new UsersService();
  const authService = new AuthService(usersService);
  authController = new AuthController(authService);
  response = null;
  statusCode = 200;
  cookieSet = null;
  cookieCleared = false;
});

Given('I have an account with email {string} and password {string}', async (email: string, password: string) => {
  const usersService = new UsersService();
  try {
    await usersService.create({ email, name: 'Cody', password });
  } catch {
    // User may already exist (module-level store is shared across instances) — that's fine.
  }
});

Given('I am authenticated', async () => {
  const usersService = new UsersService();
  try {
    await usersService.create({ email: 'cody@example.com', name: 'Cody', password: 'secret123' });
  } catch {
    // User may already exist.
  }
  const res = mockRes() as unknown as Response;
  try {
    response = await authController.login({ email: 'cody@example.com', password: 'secret123' }, res);
  } catch {
    // Login may fail if setup didn't work; response stays null.
  }
});

When('I sign up with name {string}, email {string}, and password {string}', async (name: string, email: string, password: string) => {
  const res = mockRes() as unknown as Response;
  try {
    response = await authController.signup({ name, email, password }, res);
  } catch (e) {
    response = e;
  }
});

When('I log in with email {string} and password {string}', async (email: string, password: string) => {
  const res = mockRes() as unknown as Response;
  try {
    response = await authController.login({ email, password }, res);
  } catch (e) {
    response = e;
  }
});

When('I log out', () => {
  const res = mockRes() as unknown as Response;
  response = authController.logout(res);
});

When('I request the me endpoint without a token', async () => {
  const req = mockReq({});
  const res = mockRes();
  try {
    response = await authController.me(req, res as unknown as Response);
  } catch (e) {
    response = e;
    statusCode = res.statusCode ?? 401;
  }
});

Then('I am registered as a user', () => {
  const result = response as { user: { email: string; name: string } };
  assert.ok(result.user, 'expected a user in the response');
  assert.ok(result.user.email, 'expected an email');
  assert.ok(result.user.name, 'expected a name');
});

Then('I receive an authentication cookie', () => {
  assert.ok(cookieSet, 'expected an auth cookie to be set');
});

Then('I receive an error', () => {
  assert.ok(response instanceof Error || (response as { message?: string })?.message, 'expected an error');
});

Then('the authentication cookie is cleared', () => {
  assert.ok(cookieCleared, 'expected the auth cookie to be cleared');
});

Then('I receive a 401 response', () => {
  assert.strictEqual(statusCode, 401, 'expected a 401 status code');
});
