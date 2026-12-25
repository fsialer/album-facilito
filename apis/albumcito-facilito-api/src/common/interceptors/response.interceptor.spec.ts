import { describe, expect, it } from 'vitest';
import { firstValueFrom } from 'rxjs';
import { of } from 'rxjs';
import { ResponseInterceptor } from './response.interceptor.js';

describe('ResponseInterceptor', () => {
  it('wraps successful data in the { data, timestamp } envelope', async () => {
    const interceptor = new ResponseInterceptor();
    const callHandler = { handle: () => of({ hello: 'world' }) } as unknown;

    const result = await firstValueFrom(
      interceptor.intercept({} as unknown, callHandler),
    );

    expect(result).toMatchObject({
      data: { hello: 'world' },
    });
    expect(typeof result.timestamp).toBe('string');
  });

  it('leaves undefined responses untouched', async () => {
    const interceptor = new ResponseInterceptor();
    const callHandler = { handle: () => of(undefined) } as unknown;

    const result = await firstValueFrom(
      interceptor.intercept({} as unknown, callHandler),
    );

    expect(result).toBeUndefined();
  });
});
