const API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3001';

// During a production build the backend API is not running, so skip the
// external fetch to avoid a blocking-prerender-dynamic error. At request time
// the API is expected to be reachable.
const isBuild = process.env.NEXT_PHASE === 'phase-production-build';

export interface Album {
  id: number;
  title: string;
  description?: string;
}

export interface Sticker {
  id: number;
  albumId: number;
  number: number;
  imageUrl?: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
}

async function request(path: string, options: RequestInit = {}): Promise<unknown> {
  const res = await fetch(`${API_URL}${path}`, {
    cache: 'no-store',
    credentials: 'include',
    ...options,
  });
  if (!res.ok) {
    const message = res.status === 404 ? 'not found' : `API error: ${res.status}`;
    throw new Error(message);
  }
  return res.json();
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

export async function isAuthenticated(): Promise<boolean> {
  try {
    await me();
    return true;
  } catch {
    return false;
  }
}
