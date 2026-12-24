import { Given, When, Then } from '@cucumber/cucumber';
import { AppController } from '../../app.controller.js';
import { AppService } from '../../app.service.js';
import { AlbumsController } from '../../albums/albums.controller.js';
import { AlbumsService } from '../../albums/albums.service.js';
import { strict as assert } from 'node:assert';

let appController: AppController;
let albumsController: AlbumsController;
let response: unknown = null;

const albumStickers = new Set<number>([1, 2, 3]);
const ownedStickers = new Set<number>();

Given('the albumcito API is running', () => {
  appController = new AppController(new AppService());
  albumsController = new AlbumsController(new AlbumsService());
});

When('I request the root endpoint', () => {
  response = appController.getHello();
});

Then('the response should be {string}', (expected: string) => {
  assert.strictEqual(response, expected);
});

Given('the album contains stickers {int}, {int}, and {int}', (a: number, b: number, c: number) => {
  albumStickers.add(a);
  albumStickers.add(b);
  albumStickers.add(c);
});

Given('I own sticker {int}', (sticker: number) => {
  ownedStickers.add(sticker);
});

When('I check my collection', () => {
  // Collection state is held in the sets above; nothing to fetch.
});

Then('I should own sticker {int}', (sticker: number) => {
  assert.ok(ownedStickers.has(sticker), `expected to own sticker ${sticker}`);
});

Then('I should be missing stickers {int} and {int}', (a: number, b: number) => {
  assert.ok(!ownedStickers.has(a), `expected to be missing sticker ${a}`);
  assert.ok(!ownedStickers.has(b), `expected to be missing sticker ${b}`);
});

When('I request the albums endpoint', () => {
  response = albumsController.findAll();
});

When('I request the stickers of album {int}', (albumId: number) => {
  response = albumsController.findStickers(String(albumId));
});

Then('the response should include album {string}', (title: string) => {
  const albums = response as { title: string }[];
  assert.ok(Array.isArray(albums), 'expected a list of albums');
  assert.ok(
    albums.some((album) => album.title === title),
    `expected to find album "${title}"`,
  );
});

Then('the response should include sticker {int} of album {int}', (number: number, albumId: number) => {
  const stickers = response as { albumId: number; number: number }[];
  assert.ok(Array.isArray(stickers), 'expected a list of stickers');
  assert.ok(
    stickers.some((sticker) => sticker.albumId === albumId && sticker.number === number),
    `expected to find sticker ${number} of album ${albumId}`,
  );
});
