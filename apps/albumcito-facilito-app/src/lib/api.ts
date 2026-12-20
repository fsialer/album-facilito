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

async function request(path: string): Promise<unknown> {
  const res = await fetch(`${API_URL}${path}`, { cache: 'no-store' });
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
