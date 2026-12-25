import { describe, expect, it } from 'vitest';
import { validate } from 'class-validator';
import { AddStickerDto } from './collection.dto.js';

function constraintsOf(errors: { constraints?: Record<string, string> }[]) {
  return Object.fromEntries(
    errors.map((error) => [error.property, Object.values(error.constraints ?? {})]),
  );
}

describe('AddStickerDto', () => {
  it('accepts a valid stickerId', async () => {
    const dto = Object.assign(new AddStickerDto(), { stickerId: 5 });
    expect(await validate(dto)).toEqual([]);
  });

  it('reports stickerId field errors for invalid input', async () => {
    const dto = Object.assign(new AddStickerDto(), { stickerId: -3 });
    const errors = await validate(dto);
    const byField = constraintsOf(errors);

    expect(byField.stickerId).toContain('stickerId must be a positive number');
  });

  it('reports stickerId as required when missing', async () => {
    const dto = Object.assign(new AddStickerDto(), {});
    const errors = await validate(dto);
    const byField = constraintsOf(errors);

    expect(byField.stickerId).toContain('stickerId is required');
  });
});
