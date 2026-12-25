/**
 * Shared cookie configuration for the auth cookie (`token`).
 *
 * Centralizing the cookie name and options here prevents the name from
 * diverging between the auth controller (signup/login/logout), the auth
 * guard, and the collections controller. Changing the cookie name or its
 * attributes only requires editing this file.
 */

export const TOKEN_COOKIE = 'token';

export const COOKIE_OPTIONS = {
  httpOnly: true,
  sameSite: 'lax' as const,
  domain: 'localhost',
  path: '/',
  secure: process.env.NODE_ENV === 'production',
} as const;

export const COOKIE_MAX_AGE = 7 * 24 * 60 * 60 * 1000; // 7 days
