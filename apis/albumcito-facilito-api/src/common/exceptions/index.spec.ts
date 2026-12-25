import { describe, expect, it } from 'vitest';
import {
  DomainException,
  AlbumNotFoundException,
  StickerNotFoundException,
  UserNotFoundException,
  StickerAlreadyOwnedException,
  InvalidCredentialsException,
} from './index.js';

describe('DomainException', () => {
  it('carries statusCode and message in its response', () => {
    const exception = new DomainException('boom', 418);
    expect(exception.getStatus()).toBe(418);
    expect(exception.getResponse()).toMatchObject({
      statusCode: 418,
      message: 'boom',
    });
  });
});

describe('AlbumNotFoundException', () => {
  it('is 404 with a descriptive message', () => {
    const exception = new AlbumNotFoundException(42);
    expect(exception.getStatus()).toBe(404);
    expect(exception.getResponse()).toMatchObject({
      statusCode: 404,
      message: 'Album with id 42 not found',
    });
  });
});

describe('StickerNotFoundException', () => {
  it('is 404 with a descriptive message', () => {
    const exception = new StickerNotFoundException(7);
    expect(exception.getStatus()).toBe(404);
    expect(exception.getResponse()).toMatchObject({
      statusCode: 404,
      message: 'Sticker with id 7 not found',
    });
  });
});

describe('UserNotFoundException', () => {
  it('is 404 with the user id when provided', () => {
    const exception = new UserNotFoundException('user-1');
    expect(exception.getStatus()).toBe(404);
    expect(exception.getResponse()).toMatchObject({
      statusCode: 404,
      message: 'User with id user-1 not found',
    });
  });

  it('defaults to "User not found" without an id', () => {
    const exception = new UserNotFoundException();
    expect(exception.getStatus()).toBe(404);
    expect(exception.getResponse()).toMatchObject({
      statusCode: 404,
      message: 'User not found',
    });
  });
});

describe('StickerAlreadyOwnedException', () => {
  it('is 409 with a descriptive message', () => {
    const exception = new StickerAlreadyOwnedException(3);
    expect(exception.getStatus()).toBe(409);
    expect(exception.getResponse()).toMatchObject({
      statusCode: 409,
      message: 'Sticker with id 3 is already in the collection',
    });
  });
});

describe('InvalidCredentialsException', () => {
  it('is 401', () => {
    const exception = new InvalidCredentialsException();
    expect(exception.getStatus()).toBe(401);
    expect(exception.getResponse()).toMatchObject({
      statusCode: 401,
      message: 'Invalid email or password',
    });
  });
});
