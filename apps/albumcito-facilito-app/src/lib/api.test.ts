import { describe, expect, it, beforeEach, afterEach, vi } from 'vitest';
import {
  fetchTopStickers,
  fetchLikedAlbums,
  fetchRandomSticker,
  likeAlbum,
  unlikeAlbum,
  likeSticker,
  unlikeSticker,
} from './api';

const API_URL = 'http://localhost:3001';

let mockFetch: ReturnType<typeof vi.fn>;

beforeEach(() => {
  mockFetch = vi.fn();
  vi.stubGlobal('fetch', mockFetch);
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe('engagement API', () => {
  it('fetchTopStickers calls GET /albums/top-stickers', async () => {
    const stickers = [{ id: 1, albumId: 1, number: 1, likeCount: 5 }];
    mockFetch.mockResolvedValueOnce({
      ok: true,
      headers: { get: () => 'application/json' },
      json: async () => stickers,
    });

    const result = await fetchTopStickers();

    expect(mockFetch).toHaveBeenCalledWith(
      `${API_URL}/albums/top-stickers`,
      expect.objectContaining({ cache: 'no-store', credentials: 'include' }),
    );
    expect(result).toEqual(stickers);
  });

  it('fetchRandomSticker calls GET /albums/random-sticker', async () => {
    const sticker = { id: 1, albumId: 1, number: 5 };
    mockFetch.mockResolvedValueOnce({
      ok: true,
      headers: { get: () => 'application/json' },
      json: async () => sticker,
    });

    const result = await fetchRandomSticker();

    expect(mockFetch).toHaveBeenCalledWith(
      `${API_URL}/albums/random-sticker`,
      expect.objectContaining({ cache: 'no-store', credentials: 'include' }),
    );
    expect(result).toEqual(sticker);
  });

  it('fetchLikedAlbums calls GET /albums/top-liked-albums', async () => {
    const albums = [{ id: 1, title: 'Album 1', likeCount: 5 }];
    mockFetch.mockResolvedValueOnce({
      ok: true,
      headers: { get: () => 'application/json' },
      json: async () => albums,
    });

    const result = await fetchLikedAlbums();

    expect(mockFetch).toHaveBeenCalledWith(
      `${API_URL}/albums/top-liked-albums`,
      expect.objectContaining({ cache: 'no-store', credentials: 'include' }),
    );
    expect(result).toEqual(albums);
  });

  it('likeAlbum calls POST /albums/:id/like', async () => {
    mockFetch.mockResolvedValueOnce({
      ok: true,
      headers: { get: () => 'application/json' },
      json: async () => ({ likeCount: 3 }),
    });

    const result = await likeAlbum(1);

    expect(mockFetch).toHaveBeenCalledWith(
      `${API_URL}/albums/1/like`,
      expect.objectContaining({ method: 'POST', cache: 'no-store', credentials: 'include' }),
    );
    expect(result).toEqual({ likeCount: 3 });
  });

  it('unlikeAlbum calls POST /albums/:id/unlike', async () => {
    mockFetch.mockResolvedValueOnce({
      ok: true,
      headers: { get: () => 'application/json' },
      json: async () => ({ likeCount: 1 }),
    });

    const result = await unlikeAlbum(1);

    expect(mockFetch).toHaveBeenCalledWith(
      `${API_URL}/albums/1/unlike`,
      expect.objectContaining({ method: 'POST', cache: 'no-store', credentials: 'include' }),
    );
    expect(result).toEqual({ likeCount: 1 });
  });

  it('likeSticker calls POST /albums/:albumId/stickers/:stickerId/like', async () => {
    mockFetch.mockResolvedValueOnce({
      ok: true,
      headers: { get: () => 'application/json' },
      json: async () => ({ likeCount: 2 }),
    });

    const result = await likeSticker(1, 5);

    expect(mockFetch).toHaveBeenCalledWith(
      `${API_URL}/albums/1/stickers/5/like`,
      expect.objectContaining({ method: 'POST', cache: 'no-store', credentials: 'include' }),
    );
    expect(result).toEqual({ likeCount: 2 });
  });

  it('unlikeSticker calls POST /albums/:albumId/stickers/:stickerId/unlike', async () => {
    mockFetch.mockResolvedValueOnce({
      ok: true,
      headers: { get: () => 'application/json' },
      json: async () => ({ likeCount: 0 }),
    });

    const result = await unlikeSticker(1, 5);

    expect(mockFetch).toHaveBeenCalledWith(
      `${API_URL}/albums/1/stickers/5/unlike`,
      expect.objectContaining({ method: 'POST', cache: 'no-store', credentials: 'include' }),
    );
    expect(result).toEqual({ likeCount: 0 });
  });
});
