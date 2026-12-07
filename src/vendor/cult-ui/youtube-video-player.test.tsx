// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { YouTubePlayer, YouTubePlayerControls } from './youtube-video-player';

describe('Cult UI/YouTubeVideoPlayer (vendored, unmodified)', () => {
  afterEach(() => vi.restoreAllMocks());

  it('shows the YouTube thumbnail and title, then embeds the video on play', () => {
    render(<YouTubePlayer videoId='abc123' title='Demo' />);
    expect(screen.getByAltText('Demo')).toHaveAttribute('src', 'https://i.ytimg.com/vi/abc123/hqdefault.jpg');
    expect(screen.getByRole('heading', { name: 'Demo' })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Play video' }));
    const frame = screen.getByTitle('Demo');
    expect(frame.tagName).toBe('IFRAME');
    expect(frame.getAttribute('src')).toMatch(/^https:\/\/www\.youtube\.com\/embed\/abc123\?autoplay=1/);
  });

  it('extracts the id from watch and short URLs, and prefers a custom thumbnail', () => {
    const { unmount } = render(<YouTubePlayer videoId='https://www.youtube.com/watch?v=xyz' />);
    expect(screen.getByAltText('Video thumbnail')).toHaveAttribute('src', 'https://i.ytimg.com/vi/xyz/hqdefault.jpg');
    unmount();
    const short = render(<YouTubePlayer videoId='https://youtu.be/short1' />);
    expect(screen.getByAltText('Video thumbnail')).toHaveAttribute('src', 'https://i.ytimg.com/vi/short1/hqdefault.jpg');
    short.unmount();
    render(<YouTubePlayer videoId='abc' customThumbnail='/thumb.jpg' />);
    expect(screen.getByAltText('Video thumbnail')).toHaveAttribute('src', '/thumb.jpg');
  });

  it('logs a malformed YouTube URL and uses it as is', () => {
    const error = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    render(<YouTubePlayer videoId='youtube.com bad' />);
    expect(error).toHaveBeenCalledWith('Invalid YouTube URL:', expect.anything());
  });

  it('expands into a fixed overlay and minimises on Escape', () => {
    const { container } = render(<YouTubePlayer videoId='abc' className='inline' />);
    fireEvent.click(screen.getByRole('button', { name: 'Maximize video' }));
    expect(container.firstElementChild).toHaveClass('invisible');
    expect(screen.getAllByRole('button', { name: 'Minimize video' }).length).toBeGreaterThan(0);
    expect(document.querySelector('[aria-label="Close expanded video"]')).not.toBeNull();
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(container.firstElementChild).toHaveClass('visible');
  });

  it('starts expanded when asked and exposes the controls', () => {
    render(<YouTubePlayer videoId='abc' defaultExpanded />);
    expect(screen.getAllByRole('button', { name: 'Minimize video' }).length).toBeGreaterThan(0);
    const onToggle = vi.fn();
    render(<YouTubePlayerControls videoId='solo' expanded={false} playing isHovered={false} onToggleExpand={onToggle} />);
    expect(screen.queryByRole('button', { name: 'Maximize video' })).toBeNull();
  });
});
