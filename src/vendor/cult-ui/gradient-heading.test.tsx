// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { GradientHeading } from './gradient-heading';

describe('Cult UI/GradientHeading (vendored, unmodified)', () => {
  it('renders an h3 by default with the heading text', () => {
    render(<GradientHeading>Title</GradientHeading>);
    const heading = screen.getByRole('heading', { level: 3, name: 'Title' });
    expect(heading).toBeInTheDocument();
  });

  it('wraps the text in a gradient-clip span', () => {
    const { container } = render(<GradientHeading>Clip</GradientHeading>);
    const span = container.querySelector('span');
    expect(span).toHaveClass('text-transparent');
    expect(span).toHaveClass('bg-clip-text');
  });

  it('renders as its child element when asChild is set', () => {
    render(
      <GradientHeading asChild>
        <h1>Big</h1>
      </GradientHeading>,
    );
    expect(screen.getByRole('heading', { level: 1, name: 'Big' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { level: 3 })).toBeNull();
  });

  it('passes a custom className to the wrapper element', () => {
    render(<GradientHeading className='mx-auto'>C</GradientHeading>);
    expect(screen.getByRole('heading', { level: 3, name: 'C' })).toHaveClass('mx-auto');
  });
});
