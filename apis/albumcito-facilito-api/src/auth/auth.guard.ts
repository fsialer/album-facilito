import {
  Injectable,
  CanActivate,
  ExecutionContext,
  UnauthorizedException,
} from '@nestjs/common';
import { Request } from 'express';
import { verifyToken } from './jwt.util.js';
import { TOKEN_COOKIE } from '../common/cookie.constant.js';

export interface AuthenticatedRequest extends Request {
  user?: { userId: string };
}

/**
 * AuthGuard para Albumcito Facilito.
 *
 * Adaptación del CanActivate oficial de NestJS a la realidad de este proyecto:
 * - El JWT viaja en la cookie httpOnly `token` (NO en header Authorization Bearer).
 * - Se verifica con `verifyToken` de src/auth/jwt.util.js (jsonwebtoken HS256, JWT_SECRET).
 * - Inyecta el userId (payload.sub) en request.user para que los controladores lo reutilicen
 *   en lugar de extraer/verificar el token manualmente en cada ruta.
 */
@Injectable()
export class AuthGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest<AuthenticatedRequest>();
    const token = request.cookies?.[TOKEN_COOKIE];

    if (!token) {
      throw new UnauthorizedException('Not authenticated');
    }

    try {
      const payload = verifyToken(token);
      request.user = { userId: payload.sub };
      return true;
    } catch {
      throw new UnauthorizedException('Not authenticated');
    }
  }
}
