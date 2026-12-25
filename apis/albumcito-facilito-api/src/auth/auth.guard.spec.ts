import { describe, expect, it } from 'vitest';
import { ExecutionContext, UnauthorizedException } from '@nestjs/common';
import { AuthGuard } from './auth.guard.js';
import { signToken } from './jwt.util.js';

describe('AuthGuard', () => {
  const guard = new AuthGuard();

  function mockExecutionContext(cookies: Record<string, string> | undefined) {
    const request = { cookies };
    return {
      switchToHttp: () => ({
        getRequest: () => request,
      }),
    } as unknown as ExecutionContext;
  }

  it('allows the request and sets request.user when a valid token is present', () => {
    const token = signToken({ sub: 'user-1', email: 'cody@example.com', name: 'Cody' });
    const context = mockExecutionContext({ token });
    const request = context.switchToHttp().getRequest() as {
      user?: { userId: string };
    };

    const result = guard.canActivate(context);

    expect(result).toBe(true);
    expect(request.user).toEqual({ userId: 'user-1' });
  });

  it('throws UnauthorizedException when no token is present', () => {
    const context = mockExecutionContext(undefined);
    expect(() => guard.canActivate(context)).toThrow(UnauthorizedException);
  });

  it('throws UnauthorizedException when the token is invalid', () => {
    const context = mockExecutionContext({ token: 'invalid-token' });
    expect(() => guard.canActivate(context)).toThrow(UnauthorizedException);
  });
});
