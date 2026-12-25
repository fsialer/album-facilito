import jwt from 'jsonwebtoken';
import type { SignOptions, VerifyOptions } from 'jsonwebtoken';

// Fallback solo para desarrollo local. En producción NO se debe usar este valor:
// define JWT_SECRET con un secreto fuerte antes de desplegar.
const JWT_SECRET = process.env.JWT_SECRET ?? 'albumcito-dev-secret-change-me-in-production';
const DEFAULT_EXPIRES_IN = '7d';

interface TokenPayload {
  sub: string;
  email: string;
  name: string;
}

export function signToken(payload: TokenPayload, options?: SignOptions): string {
  return jwt.sign(payload, JWT_SECRET, {
    expiresIn: DEFAULT_EXPIRES_IN,
    ...options,
  });
}

export function verifyToken(token: string, options?: VerifyOptions): TokenPayload {
  return jwt.verify(token, JWT_SECRET, {
    algorithms: ['HS256'],
    ...options,
  }) as TokenPayload;
}

export { JWT_SECRET };
