const API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3001';

// During a production build the backend API is not running, so skip the
// external fetch to avoid a blocking-prerender-dynamic error. At request time
// the API is expected to be reachable.
const isBuild = process.env.NEXT_PHASE === 'phase-production-build';

export interface Album {
  id: number;
  title: string;
  description?: string;
  likeCount?: number;
}

export interface Sticker {
  id: number;
  albumId: number;
  number: number;
  imageUrl?: string;
  likeCount?: number;
}

export interface User {
  id: string;
  email: string;
  name: string;
}

export class ApiError extends Error {
  readonly status: number;
  readonly isUnauthorized: boolean;
  readonly isForbidden: boolean;
  readonly isServerError: boolean;
  readonly isNotFound: boolean;
  readonly isTimeout: boolean;

  constructor(message: string, status: number, isTimeout = false) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.isUnauthorized = status === 401;
    this.isForbidden = status === 403;
    this.isServerError = status >= 500;
    this.isNotFound = status === 404;
    this.isTimeout = isTimeout;
  }
}

const MAX_RETRIES = 3;
const RETRY_BASE_DELAY_MS = 300;

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function request(path: string, options: RequestInit = {}): Promise<unknown> {
  let lastError: Error | null = null;

  for (let attempt = 0; attempt <= MAX_RETRIES; attempt++) {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 10000);

      const res = await fetch(`${API_URL}${path}`, {
        cache: 'no-store',
        credentials: 'include',
        signal: controller.signal,
        ...options,
      });

      clearTimeout(timeoutId);

      if (!res.ok) {
        let message = res.status === 404 ? 'not found' : `API error: ${res.status}`;
        try {
          const body = await res.json();
          if (typeof body === 'object' && body !== null) {
            if (body.message) message = String(body.message);
            else if (body.error) message = String(body.error);
          }
        } catch {
          // Ignore parse errors and fall back to the status-based message.
        }
        throw new ApiError(message, res.status);
      }

      const contentType = res.headers.get('content-type') ?? '';
      if (!contentType.includes('application/json')) {
        const body = await res.text().catch(() => '');
        throw new Error(
          `API returned non-JSON (${res.status} ${contentType}) for ${path}. ` +
            `Expected the backend at ${API_URL}. Body starts with: ${body.slice(0, 200)}`,
        );
      }

      const body = await res.json();

      // Unwrap the backend's success response envelope: { data, timestamp }.
      // All successful endpoints now return the payload under `data`. If the
      // body is not an envelope (e.g. a handler returning undefined), return it
      // as-is so nothing downstream breaks.
      if (typeof body === 'object' && body !== null && 'data' in body) {
        return body.data;
      }
      return body;
    } catch (error) {
      if (error instanceof ApiError && !error.isServerError && !error.isTimeout) {
        // Don't retry client errors (4xx except 429/5xx) or non-retryable errors
        throw error;
      }

      lastError = error as Error;

      // Don't retry on the last attempt
      if (attempt === MAX_RETRIES) {
        break;
      }

      // Exponential backoff with jitter
      const delayMs = RETRY_BASE_DELAY_MS * Math.pow(2, attempt);
      await sleep(delayMs);
    }
  }

  throw lastError ?? new Error(`API request failed for ${path}`);
}

export async function fetchAlbums(): Promise<Album[]> {
  if (isBuild) {
    return [];
  }
  return (await request('/albums')) as Album[];
}

export async function fetchAlbum(albumId: number): Promise<Album> {
  if (isBuild) {
    return { id: albumId, title: '' };
  }
  return (await request(`/albums/${albumId}`)) as Album;
}

export async function fetchAlbumStickers(albumId: number): Promise<Sticker[]> {
  if (isBuild) {
    return [];
  }
  return (await request(`/albums/${albumId}/stickers`)) as Sticker[];
}

export interface SignupDto {
  name: string;
  email: string;
  password: string;
}

export interface LoginDto {
  email: string;
  password: string;
}

export async function signup(dto: SignupDto): Promise<{ user: User }> {
  if (isBuild) {
    return { user: { id: '1', email: dto.email, name: dto.name } };
  }
  return (await request('/auth/signup', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(dto),
  })) as { user: User };
}

export async function login(dto: LoginDto): Promise<{ user: User }> {
  if (isBuild) {
    return { user: { id: '1', email: dto.email, name: 'User' } };
  }
  return (await request('/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(dto),
  })) as { user: User };
}

export async function logout(): Promise<{ ok: boolean }> {
  if (isBuild) {
    return { ok: true };
  }
  return (await request('/auth/logout', {
    method: 'POST',
  })) as { ok: boolean };
}

export async function me(): Promise<User> {
  if (isBuild) {
    return { id: '1', email: 'user@example.com', name: 'User' };
  }
  return (await request('/auth/me')) as User;
}

export async function fetchMyStickers(): Promise<Sticker[]> {
  if (isBuild) {
    return [];
  }
  const result = await request('/collections/me');
  return (result as { stickers: Sticker[] }).stickers;
}

export async function addStickerToCollection(stickerId: number): Promise<{ stickers: Sticker[] }> {
  if (isBuild) {
    return { stickers: [] };
  }
  return (await request('/collections/me/stickers', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ stickerId }),
  })) as { stickers: Sticker[] };
}

export interface OnboardingStatus {
  onboarding: boolean | null;
  createdAt: number;
  onboardingCompletedAt: number | null;
  durationMs: number | null;
}

export async function fetchMyOnboardingStatus(): Promise<OnboardingStatus> {
  if (isBuild) {
    return { onboarding: false, createdAt: 0, onboardingCompletedAt: null, durationMs: null };
  }
  return (await request('/collections/me/onboarding')) as OnboardingStatus;
}

export async function fetchTopStickers(): Promise<Sticker[]> {
  if (isBuild) {
    return [];
  }
  return (await request('/albums/top-stickers')) as Sticker[];
}

export async function fetchRandomSticker(): Promise<Sticker> {
  if (isBuild) {
    return { id: 1, albumId: 1, number: 1 };
  }
  return (await request('/albums/random-sticker')) as Sticker;
}

export async function fetchLikedAlbums(): Promise<Album[]> {
  if (isBuild) {
    return [];
  }
  return (await request('/albums/top-liked-albums')) as Album[];
}

export async function likeAlbum(albumId: number): Promise<{ likeCount: number }> {
  if (isBuild) {
    return { likeCount: 0 };
  }
  return (await request(`/albums/${albumId}/like`, {
    method: 'POST',
  })) as { likeCount: number };
}

export async function unlikeAlbum(albumId: number): Promise<{ likeCount: number }> {
  if (isBuild) {
    return { likeCount: 0 };
  }
  return (await request(`/albums/${albumId}/unlike`, {
    method: 'POST',
  })) as { likeCount: number };
}

export async function likeSticker(albumId: number, stickerId: number): Promise<{ likeCount: number }> {
  if (isBuild) {
    return { likeCount: 0 };
  }
  return (await request(`/albums/${albumId}/stickers/${stickerId}/like`, {
    method: 'POST',
  })) as { likeCount: number };
}

export async function unlikeSticker(albumId: number, stickerId: number): Promise<{ likeCount: number }> {
  if (isBuild) {
    return { likeCount: 0 };
  }
  return (await request(`/albums/${albumId}/stickers/${stickerId}/unlike`, {
    method: 'POST',
  })) as { likeCount: number };
}

export async function isAuthenticated(): Promise<boolean> {
  try {
    await me();
    return true;
  } catch {
    return false;
  }
}
