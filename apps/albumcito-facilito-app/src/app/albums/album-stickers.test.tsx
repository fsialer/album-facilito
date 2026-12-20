import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { AlbumStickers } from './album-stickers';

describe('AlbumStickers', () => {
  it('renders a sticker per sticker with its number', () => {
    render(
      <AlbumStickers
        stickers={[
          { id: 1, albumId: 1, number: 1 },
          { id: 2, albumId: 1, number: 6 },
        ]}
      />
    );
    expect(screen.getByText('1')).toBeInTheDocument();
    expect(screen.getByText('6')).toBeInTheDocument();
  });
});
