// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import DefaultMedia, { BackgroundMedia } from './bg-media';

describe('Cult UI/BackgroundMedia (vendored, unmodified)', () => {
  afterEach(() => vi.restoreAllMocks());

  it('shows an image under a light overlay by default', () => {
    const { container } = render(<BackgroundMedia src='/hero.jpg' alt='Hero' />);
    expect(screen.getByAltText('Hero')).toHaveAttribute('src', '/hero.jpg');
    expect(container.firstElementChild).toHaveClass('before:bg-white', 'overflow-hidden');
    expect(screen.queryByRole('button')).toBeNull();
  });

  it('uses the dark or no overlay', () => {
    const { container, rerender } = render(<BackgroundMedia src='/a.jpg' variant='dark' />);
    expect(container.firstElementChild).toHaveClass('before:bg-black');
    rerender(<BackgroundMedia src='/a.jpg' variant='none' />);
    expect(container.firstElementChild).not.toHaveClass('before:absolute');
  });

  it('plays a muted video with a pause/play toggle', () => {
    const pause = vi.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(() => undefined);
    const play = vi.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue(undefined);
    const { container } = render(<DefaultMedia type='video' src='/clip.mp4' />);
    const video = container.querySelector('video') as HTMLVideoElement;
    expect(video.muted).toBe(true);
    expect(video.querySelector('source')).toHaveAttribute('src', '/clip.mp4');
    expect(container.firstElementChild).toHaveClass('z-10');
    fireEvent.click(screen.getByRole('button', { name: 'Pause video' }));
    expect(pause).toHaveBeenCalledOnce();
    fireEvent.click(screen.getByRole('button', { name: 'Play video' }));
    expect(play).toHaveBeenCalledOnce();
    expect(screen.getByRole('button', { name: 'Pause video' })).toHaveTextContent('Pause');
  });
});
