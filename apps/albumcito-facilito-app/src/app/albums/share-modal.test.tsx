import { render, screen, fireEvent } from '@testing-library/react';
import { describe, expect, it, vi, beforeEach, afterEach } from 'vitest';
import { ShareModal } from './share-modal';

describe('ShareModal', () => {
  const openUrl = 'http://localhost:3000/album/1';
  const openTitle = 'Cody\'s Album #1';

  beforeEach(() => {
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText: vi.fn() },
      writable: true,
    });
    vi.spyOn(window, 'open').mockImplementation(() => null as unknown as Window);
    vi.spyOn(navigator.clipboard, 'writeText').mockResolvedValue(undefined);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('renders nothing when closed', () => {
    render(<ShareModal open={false} onClose={vi.fn()} url={openUrl} title={openTitle} />);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('renders sharing options when open', () => {
    render(<ShareModal open={true} onClose={vi.fn()} url={openUrl} title={openTitle} />);
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByText(openTitle)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /facebook/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /x \/ twitter/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /whatsapp/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /copy link/i })).toBeInTheDocument();
  });

  it('opens social links in a new tab', () => {
    render(<ShareModal open={true} onClose={vi.fn()} url={openUrl} title={openTitle} />);
    fireEvent.click(screen.getByRole('button', { name: /facebook/i }));
    expect(window.open).toHaveBeenCalledWith(
      expect.stringContaining('facebook.com/sharer'),
      '_blank',
      expect.any(String),
    );
    fireEvent.click(screen.getByRole('button', { name: /whatsapp/i }));
    expect(window.open).toHaveBeenCalledWith(
      expect.stringContaining('wa.me'),
      '_blank',
      expect.any(String),
    );
  });

  it('copies the link to the clipboard', async () => {
    render(<ShareModal open={true} onClose={vi.fn()} url={openUrl} title={openTitle} />);
    fireEvent.click(screen.getByRole('button', { name: /copy link/i }));
    await vi.waitFor(() => {
      expect(navigator.clipboard.writeText).toHaveBeenCalledWith(openUrl);
    });
    await vi.waitFor(() => {
      expect(screen.getByRole('button', { name: /copied/i })).toBeInTheDocument();
    });
  });

  it('closes via the cancel button', () => {
    const onClose = vi.fn();
    render(<ShareModal open={true} onClose={onClose} url={openUrl} title={openTitle} />);
    fireEvent.click(screen.getByRole('button', { name: /cancel/i }));
    expect(onClose).toHaveBeenCalled();
  });
});
