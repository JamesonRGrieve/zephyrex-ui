// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { FocusCards } from './focus-cards';
import { sampleImage } from './samples.fixture';

describe('Aceternity/FocusCards (vendored, unmodified)', () => {
  it('renders each card and blurs the others on hover', () => {
    const { container } = render(<FocusCards cards={[0, 1].map((i) => ({ title: `Card ${i}`, src: sampleImage(i) }))} />);
    expect(screen.getAllByRole('img')).toHaveLength(2);
    expect(screen.getByText('Card 0')).toBeInTheDocument();
    const cards = container.querySelectorAll('img');
    fireEvent.mouseEnter(cards[0]?.parentElement as HTMLElement);
    expect(container.innerHTML).toContain('blur');
  });
});
