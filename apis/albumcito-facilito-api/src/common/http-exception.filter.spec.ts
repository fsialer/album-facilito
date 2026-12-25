import { describe, expect, it, vi } from 'vitest';
import { HttpException } from '@nestjs/common';
import { NotFoundException } from '@nestjs/common';
import { HttpExceptionFilter } from './http-exception.filter.js';
import { StickerNotFoundException } from './exceptions/sticker-not-found.exception.js';

function mockHost(url = '/collections/me/stickers') {
  const captured: { statusCode?: number; body?: unknown } = {};
  const response = {
    status: (code: number) => {
      captured.statusCode = code;
      return response;
    },
    json: (data: unknown) => {
      captured.body = data;
    },
  } as unknown;
  const request = { url };
  const host = {
    switchToHttp: () => ({
      getResponse: () => response,
      getRequest: () => request,
    }),
  };
  return { host, captured, response, request };
}

describe('HttpExceptionFilter', () => {
  it('produces the standard error shape for an HttpException', () => {
    const filter = new HttpExceptionFilter();
    const { host, captured } = mockHost();
    const exception = new NotFoundException('Album with id 999 not found');

    filter.catch(exception, host);

    expect(captured.statusCode).toBe(404);
    expect(captured.body).toMatchObject({
      statusCode: 404,
      message: 'Album with id 999 not found',
      path: '/collections/me/stickers',
    });
    expect(typeof captured.body?.timestamp).toBe('string');
  });

  it('preserves extra fields such as `errors` from validation exceptions', () => {
    const filter = new HttpExceptionFilter();
    const { host, captured } = mockHost();
    const exception = new StickerNotFoundException(999);
    // Simulate an exception whose response carries extra structured details.
    vi.spyOn(exception, 'getResponse').mockReturnValue({
      statusCode: 404,
      message: 'Sticker with id 999 not found',
      errors: [{ field: 'stickerId', messages: ['stickerId must exist'] }],
    });

    filter.catch(exception, host);

    expect(captured.statusCode).toBe(404);
    expect(captured.body).toMatchObject({
      statusCode: 404,
      message: 'Sticker with id 999 not found',
      errors: [{ field: 'stickerId', messages: ['stickerId must exist'] }],
      path: '/collections/me/stickers',
    });
  });

  it('handles a string message exception', () => {
    const filter = new HttpExceptionFilter();
    const { host, captured } = mockHost();
    const exception = new HttpException('Something went wrong', 400);

    filter.catch(exception, host);

    expect(captured.statusCode).toBe(400);
    expect(captured.body).toMatchObject({
      statusCode: 400,
      message: 'Something went wrong',
    });
  });

  it('maps non-HTTP errors to 500 without leaking internals in production', () => {
    const filter = new HttpExceptionFilter();
    const { host, captured } = mockHost();
    const originalEnv = process.env.NODE_ENV;
    process.env.NODE_ENV = 'production';
    try {
      const exception = new Error('boom');
      filter.catch(exception, host);
    } finally {
      process.env.NODE_ENV = originalEnv;
    }

    expect(captured.statusCode).toBe(500);
    expect(captured.body).toMatchObject({
      statusCode: 500,
      message: 'Internal server error',
    });
  });
});
