import { Given, When, Then } from '@cucumber/cucumber';
import { AlbumsController } from '../../albums/albums.controller.js';
import { AlbumsService } from '../../albums/albums.service.js';
import { strict as assert } from 'node:assert';

let albumsController: AlbumsController;
let response: unknown = null;
// statusCode is read by the shared "the response status is {int}" step
// defined in collections.steps.ts; eslint can't see cross-file usage.
let statusCode = 200; // eslint-disable-line @typescript-eslint/no-unused-vars

Given('the engagement API is running', () => {
  const albumsService = new AlbumsService();
  albumsController = new AlbumsController(albumsService);
  response = null;
  statusCode = 200;
});

When('I like album {int}', (albumId: number) => {
  try {
    response = albumsController.likeAlbum(String(albumId));
    statusCode = 200;
  } catch (e) {
    response = e;
    statusCode = (e as { status?: number })?.status ?? 500;
  }
});

When('I like album {int} twice', (albumId: number) => {
  try {
    albumsController.likeAlbum(String(albumId));
    albumsController.likeAlbum(String(albumId));
  } catch {
    // ignore
  }
});

When('I unlike album {int}', (albumId: number) => {
  try {
    response = albumsController.unlikeAlbum(String(albumId));
    statusCode = 200;
  } catch (e) {
    response = e;
    statusCode = (e as { status?: number })?.status ?? 500;
  }
});

When('I like sticker {int}', (stickerId: number) => {
  try {
    response = albumsController.likeSticker('1', String(stickerId));
    statusCode = 200;
  } catch (e) {
    response = e;
    statusCode = (e as { status?: number })?.status ?? 500;
  }
});

When('I like sticker {int} through album {int}', (stickerId: number, albumId: number) => {
  try {
    response = albumsController.likeSticker(String(albumId), String(stickerId));
    statusCode = 200;
  } catch (e) {
    response = e;
    statusCode = (e as { status?: number })?.status ?? 500;
  }
});

When('I like sticker {int} twice', (stickerId: number) => {
  try {
    albumsController.likeSticker('1', String(stickerId));
    albumsController.likeSticker('1', String(stickerId));
  } catch {
    // ignore
  }
});

When('I unlike sticker {int}', (stickerId: number) => {
  try {
    response = albumsController.unlikeSticker('1', String(stickerId));
    statusCode = 200;
  } catch (e) {
    response = e;
    statusCode = (e as { status?: number })?.status ?? 500;
  }
});

When('I like sticker {int} {int} times', (stickerId: number, count: number) => {
  for (let i = 0; i < count; i++) {
    try {
      albumsController.likeSticker('1', String(stickerId));
    } catch {
      // ignore
    }
  }
});

When('I like album {int} {int} times', (albumId: number, count: number) => {
  for (let i = 0; i < count; i++) {
    try {
      albumsController.likeAlbum(String(albumId));
    } catch {
      // ignore
    }
  }
});

When('I request the top stickers', () => {
  try {
    response = albumsController.findTopStickers();
    statusCode = 200;
  } catch (e) {
    response = e;
    statusCode = (e as { status?: number })?.status ?? 500;
  }
});

When('I request the top liked albums', () => {
  try {
    response = albumsController.findTopLikedAlbums();
    statusCode = 200;
  } catch (e) {
    response = e;
    statusCode = (e as { status?: number })?.status ?? 500;
  }
});

Then('album {int} has {int} like', (_albumId: number, count: number) => {
  const body = response as { likeCount: number } | undefined;
  assert.ok(body, 'expected a response body');
  assert.strictEqual(body.likeCount, count, `expected likeCount ${count}`);
});

Then('sticker {int} has {int} like', (_stickerId: number, count: number) => {
  const body = response as { likeCount: number } | undefined;
  assert.ok(body, 'expected a response body');
  assert.strictEqual(body.likeCount, count, `expected likeCount ${count}`);
});

Then('sticker {int} is first', (stickerId: number) => {
  const stickers = response as { id: number }[];
  assert.ok(Array.isArray(stickers), 'expected a list of stickers');
  assert.strictEqual(stickers[0].id, stickerId, `expected sticker ${stickerId} first`);
});

Then('sticker {int} is second', (stickerId: number) => {
  const stickers = response as { id: number }[];
  assert.ok(Array.isArray(stickers), 'expected a list of stickers');
  assert.strictEqual(stickers[1].id, stickerId, `expected sticker ${stickerId} second`);
});

Then('sticker {int} is third', (stickerId: number) => {
  const stickers = response as { id: number }[];
  assert.ok(Array.isArray(stickers), 'expected a list of stickers');
  assert.strictEqual(stickers[2].id, stickerId, `expected sticker ${stickerId} third`);
});

Then('album {int} is first', (albumId: number) => {
  const albums = response as { id: number }[];
  assert.ok(Array.isArray(albums), 'expected a list of albums');
  assert.strictEqual(albums[0].id, albumId, `expected album ${albumId} first`);
});

Then('album {int} is second', (albumId: number) => {
  const albums = response as { id: number }[];
  assert.ok(Array.isArray(albums), 'expected a list of albums');
  assert.strictEqual(albums[1].id, albumId, `expected album ${albumId} second`);
});

Then('album {int} is third', (albumId: number) => {
  const albums = response as { id: number }[];
  assert.ok(Array.isArray(albums), 'expected a list of albums');
  assert.strictEqual(albums[2].id, albumId, `expected album ${albumId} third`);
});
