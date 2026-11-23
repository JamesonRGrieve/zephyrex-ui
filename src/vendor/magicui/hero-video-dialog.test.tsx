// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { HeroVideoDialog } from './hero-video-dialog';

// A data URI keeps happy-dom from opening a real socket for the iframe.
const props = {
  videoSrc: 'data:text/html,<h1>video</h1>',
  thumbnailSrc: '/thumb.jpg',
};

describe('Magic UI/HeroVideoDialog (vendored, unmodified)', () => {
  it('renders the thumbnail and a play trigger', () => {
    render(<HeroVideoDialog {...props} thumbnailAlt='Demo thumbnail' />);
    const thumb = screen.getByAltText('Demo thumbnail');
    expect(thumb).toHaveAttribute('src', '/thumb.jpg');
    expect(screen.getByRole('button', { name: 'Play video' })).toBeInTheDocument();
  });

  it('does not render the video iframe until opened', () => {
    render(<HeroVideoDialog {...props} />);
    expect(screen.queryByTitle('Hero Video player')).not.toBeInTheDocument();
  });

  it('opens the dialog with an iframe pointing at videoSrc', () => {
    render(<HeroVideoDialog {...props} />);
    fireEvent.click(screen.getByRole('button', { name: 'Play video' }));
    const iframe = screen.getByTitle('Hero Video player');
    expect(iframe).toHaveAttribute('src', 'data:text/html,<h1>video</h1>');
  });

  it('closes the dialog when the backdrop is activated', async () => {
    const { container } = render(<HeroVideoDialog {...props} />);
    fireEvent.click(screen.getByRole('button', { name: 'Play video' }));
    expect(screen.getByTitle('Hero Video player')).toBeInTheDocument();
    const backdrop = container.querySelector('div[role="button"]') as HTMLElement;
    fireEvent.keyDown(backdrop, { key: 'Escape' });
    await waitFor(() => expect(screen.queryByTitle('Hero Video player')).not.toBeInTheDocument());
  });

  it('merges a custom className onto the root', () => {
    const { container } = render(<HeroVideoDialog {...props} className='hero-x' />);
    expect(container.firstElementChild).toHaveClass('hero-x');
  });
});
