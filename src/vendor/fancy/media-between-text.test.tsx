// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import MediaBetweenText from './media-between-text';

describe('Fancy/MediaBetweenText (vendored, unmodified)', () => {
  it('places an image between the two texts, described by them', () => {
    render(<MediaBetweenText firstText='left' secondText='right' mediaUrl='/m.png' mediaType='image' />);
    expect(screen.getByText('left')).toBeInTheDocument();
    expect(screen.getByText('right')).toBeInTheDocument();
    expect(screen.getByAltText('left right')).toHaveAttribute('src', '/m.png');
  });

  it('uses a video for video media', () => {
    const { container } = render(<MediaBetweenText firstText='a' secondText='b' mediaUrl='/m.mp4' mediaType='video' />);
    expect(container.querySelector('video source')?.getAttribute('src')).toBe('/m.mp4');
  });

  it('survives hover in hover mode', () => {
    const { container } = render(<MediaBetweenText firstText='a' secondText='b' mediaUrl='/m.png' mediaType='image' triggerType='hover' />);
    expect(() => fireEvent.mouseEnter(container.firstElementChild as HTMLElement)).not.toThrow();
  });
});
