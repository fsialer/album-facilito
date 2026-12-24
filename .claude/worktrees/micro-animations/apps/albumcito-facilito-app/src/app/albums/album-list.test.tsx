import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { AlbumList } from './album-list';

describe('AlbumList', () => {
  it('renders an album card per album', () => {
    render(
      <AlbumList
        albums={[
          { id: 1, title: 'Álbum de Cody: Aventuras' },
          { id: 2, title: 'Álbum de Cody: Viajes' },
        ]}
      />
    );
    expect(screen.getByText(/Álbum de Cody: Aventuras/i)).toBeInTheDocument();
    expect(screen.getByText(/Álbum de Cody: Viajes/i)).toBeInTheDocument();
  });

  it('links each album to its sticker page', () => {
    render(<AlbumList albums={[{ id: 1, title: 'Álbum de Cody: Aventuras' }]} />);
    expect(screen.getByRole('link', { name: /View stickers/i })).toBeInTheDocument();
  });
});
