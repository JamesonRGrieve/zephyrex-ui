// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { TextRevealCard, TextRevealCardDescription, TextRevealCardTitle } from './text-reveal-card';

describe('Aceternity/TextRevealCard (vendored, unmodified)', () => {
  it('renders the text, the hidden reveal text and its children', () => {
    render(
      <TextRevealCard text='front' revealText='behind'>
        <TextRevealCardTitle>Title</TextRevealCardTitle>
        <TextRevealCardDescription>Desc</TextRevealCardDescription>
      </TextRevealCard>,
    );
    expect(screen.getByText('front')).toBeInTheDocument();
    expect(screen.getByText('behind')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Title' })).toBeInTheDocument();
    expect(screen.getByText('Desc')).toBeInTheDocument();
  });
});
