// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import StackingCards, { StackingCardItem } from './stacking-cards';

describe('Fancy/StackingCards (vendored, unmodified)', () => {
  it('renders each card in a sticky item', () => {
    render(
      <StackingCards totalCards={2}>
        <StackingCardItem index={0}>
          <p>first</p>
        </StackingCardItem>
        <StackingCardItem index={1}>
          <p>second</p>
        </StackingCardItem>
      </StackingCards>,
    );
    expect(screen.getByText('first').closest('.sticky')).not.toBeNull();
    expect(screen.getByText('second')).toBeInTheDocument();
  });
});
