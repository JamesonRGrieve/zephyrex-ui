// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import DefaultCard, { ShiftCard, ShiftCardContent, ShiftCardHeader } from './shift-card';

const card = () => (
  <ShiftCard
    className='custom'
    topContent={<span>Top</span>}
    topAnimateContent={<span>Revealed</span>}
    middleContent={<span>Middle</span>}
    bottomContent={<span>Bottom</span>}
  />
);

describe('Cult UI/ShiftCard (vendored, unmodified)', () => {
  it('shows the resting state', () => {
    render(card());
    expect(screen.getByText('Top')).toBeInTheDocument();
    expect(screen.getByText('Middle')).toBeInTheDocument();
    expect(screen.getByText('Bottom')).toBeInTheDocument();
    expect(screen.queryByText('Revealed')).toBeNull();
    expect(screen.getByText('Top').closest('.custom')).not.toBeNull();
  });

  it('swaps the middle for the animated header content while hovered', async () => {
    render(card());
    const root = screen.getByText('Top').closest('.custom') as HTMLElement;
    fireEvent.mouseEnter(root);
    expect(screen.getByText('Revealed')).toBeInTheDocument();
    await waitFor(() => expect(screen.queryByText('Middle')).toBeNull());
    fireEvent.mouseLeave(root);
    expect(await screen.findByText('Middle')).toBeInTheDocument();
    await waitFor(() => expect(screen.queryByText('Revealed')).toBeNull());
  });

  it('exports its parts and a default', () => {
    expect(DefaultCard).toBe(ShiftCard);
    render(
      <>
        <ShiftCardHeader data-testid='h'>H</ShiftCardHeader>
        <ShiftCardContent isHovered={false} className='c'>
          C
        </ShiftCardContent>
      </>,
    );
    expect(screen.getByTestId('h')).toHaveTextContent('H');
    expect(screen.getByText('C')).toHaveClass('c');
  });
});
