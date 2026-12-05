// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { CollabAvatar } from './collab-avatar';

describe('Cult UI/CollabAvatar (vendored, unmodified)', () => {
  it('labels itself with the name and shows two initials', () => {
    render(<CollabAvatar name='ada  lovelace' color='#123456' />);
    const avatar = screen.getByRole('img', { name: 'ada lovelace' });
    expect(avatar).toHaveAttribute('title', 'ada  lovelace');
    expect(avatar).toHaveTextContent('AL');
    expect(avatar).toHaveAttribute('data-slot', 'collab-avatar');
  });

  it('takes the first two letters of a single word and one of a single letter', () => {
    const { rerender } = render(<CollabAvatar name='linus' color='#000' />);
    expect(screen.getByRole('img')).toHaveTextContent('LI');
    rerender(<CollabAvatar name='q' color='#000' />);
    expect(screen.getByRole('img')).toHaveTextContent('Q');
  });

  it('sizes and colours itself from props', () => {
    render(<CollabAvatar name='Grace Hopper' color='rgb(255, 0, 0)' size={50} className='ring' />);
    const avatar = screen.getByRole('img');
    expect(avatar.style.width).toBe('50px');
    expect(avatar.style.fontSize).toBe('19px');
    expect(avatar.style.color).toBe('rgb(255, 0, 0)');
    expect(avatar).toHaveClass('ring');
  });
});
