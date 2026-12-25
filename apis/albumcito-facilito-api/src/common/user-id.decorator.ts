import { createParamDecorator, ExecutionContext, UnauthorizedException } from '@nestjs/common';
import type { AuthenticatedRequest } from '../auth/auth.guard.js';

/**
 * Decorador que extrae el userId del usuario autenticado.
 *
 * El `AuthGuard` ya verificó el JWT e inyectó `request.user = { userId }`,
 * por lo que los controladores no necesitan volver a leer ni verificar el token.
 * Este decorador simplemente lee `request.user.userId`.
 */
export const UserId = createParamDecorator(
  (_data: unknown, ctx: ExecutionContext): string => {
    const request = ctx.switchToHttp().getRequest<AuthenticatedRequest>();
    if (!request.user) {
      throw new UnauthorizedException('Not authenticated');
    }
    return request.user.userId;
  },
);
