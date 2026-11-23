// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { AvatarCircles } from './avatar-circles';

const urls = [
  { imageUrl: '/a.png', profileUrl: 'https://example.com/a' },
  { imageUrl: '/b.png', profileUrl: 'https://example.com/b' },
];

describe('Magic UI/AvatarCircles (vendored, unmodified)', () => {
  it('renders one linked image per avatar', () => {
    const { container } = render(<AvatarCircles avatarUrls={urls} />);
    const imgs = container.querySelectorAll('img');
    expect(imgs).toHaveLength(2);
    expect(imgs[0]).toHaveAttribute('src', '/a.png');
    expect(imgs[0]).toHaveAttribute('alt', 'Avatar 1');
  });

  it('links each avatar to its profile url', () => {
    render(<AvatarCircles avatarUrls={urls} />);
    const link = screen.getByRole('link', { name: 'Avatar 1' });
    expect(link).toHaveAttribute('href', 'https://example.com/a');
    expect(link).toHaveAttribute('target', '_blank');
  });

  it('shows the overflow badge when numPeople > 0', () => {
    render(<AvatarCircles avatarUrls={urls} numPeople={42} />);
    expect(screen.getByText('+42')).toBeInTheDocument();
  });

  it('omits the overflow badge when numPeople is absent or zero', () => {
    render(<AvatarCircles avatarUrls={urls} numPeople={0} />);
    expect(screen.queryByText(/^\+/)).not.toBeInTheDocument();
  });

  it('merges a custom className onto the wrapper', () => {
    const { container } = render(<AvatarCircles avatarUrls={urls} className='avatars-x' />);
    expect(container.firstElementChild).toHaveClass('avatars-x');
  });
});
