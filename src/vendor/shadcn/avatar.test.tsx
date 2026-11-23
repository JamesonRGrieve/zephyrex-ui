// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Avatar, AvatarFallback, AvatarImage } from './avatar';

describe('shadcn/Avatar (vendored, unmodified)', () => {
  it('shows the fallback while the image has not loaded', () => {
    render(
      <Avatar>
        <AvatarImage src='/a.png' alt='Jordan' />
        <AvatarFallback>JL</AvatarFallback>
      </Avatar>,
    );
    expect(screen.getByText('JL')).toBeInTheDocument();
  });

  it('merges a className onto the root', () => {
    const { container } = render(
      <Avatar className='avatar-x'>
        <AvatarFallback>A</AvatarFallback>
      </Avatar>,
    );
    expect(container.firstElementChild).toHaveClass('rounded-full', 'avatar-x');
  });
});
