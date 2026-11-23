// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { VideoText } from './video-text';

describe('Magic UI/VideoText (vendored, unmodified)', () => {
  it('plays the source video and keeps the text for screen readers', () => {
    const { container } = render(<VideoText src='/clip.webm'>Ocean</VideoText>);
    expect(container.querySelector('source')?.getAttribute('src')).toBe('/clip.webm');
    expect(screen.getByText('Ocean')).toHaveClass('sr-only');
  });

  it('passes the playback flags to the video element', () => {
    const { container } = render(
      <VideoText src='/clip.webm' autoPlay={false} loop={false} preload='none'>
        Ocean
      </VideoText>,
    );
    const video = container.querySelector('video') as HTMLVideoElement;
    expect(video.autoplay).toBe(false);
    expect(video.loop).toBe(false);
    expect(video.getAttribute('preload')).toBe('none');
  });

  it('masks the video with an svg of the text', () => {
    const { container } = render(
      <VideoText src='/clip.webm' fontSize={12}>
        Ocean
      </VideoText>,
    );
    const mask = (container.querySelector('video')?.parentElement as HTMLElement).style.maskImage;
    expect(decodeURIComponent(mask)).toContain('>Ocean</text>');
    expect(decodeURIComponent(mask)).toContain("font-size='12vw'");
  });

  it('renders as the requested element', () => {
    const { container } = render(
      <VideoText src='/clip.webm' as='section' className='vt-x'>
        Ocean
      </VideoText>,
    );
    expect(container.querySelector('section.vt-x')).not.toBeNull();
  });

  it('stops listening for resizes on unmount', () => {
    const remove = vi.spyOn(window, 'removeEventListener');
    const { unmount } = render(<VideoText src='/clip.webm'>Ocean</VideoText>);
    unmount();
    expect(remove).toHaveBeenCalledWith('resize', expect.any(Function));
    remove.mockRestore();
  });
});
