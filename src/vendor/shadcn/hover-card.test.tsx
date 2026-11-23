// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { HoverCard, HoverCardContent, HoverCardTrigger } from './hover-card';

describe('shadcn/HoverCard (vendored, unmodified)', () => {
  it('renders the trigger as a link and hides the card until hovered', () => {
    render(
      <HoverCard>
        <HoverCardTrigger href='/u'>@u</HoverCardTrigger>
        <HoverCardContent>card</HoverCardContent>
      </HoverCard>,
    );
    expect(screen.getByRole('link', { name: '@u' })).toHaveAttribute('href', '/u');
    expect(screen.queryByText('card')).toBeNull();
  });

  it('shows the card when open', () => {
    render(
      <HoverCard open>
        <HoverCardTrigger href='/u'>@u</HoverCardTrigger>
        <HoverCardContent className='hc-x'>card</HoverCardContent>
      </HoverCard>,
    );
    expect(screen.getByText('card')).toHaveClass('hc-x');
  });
});
