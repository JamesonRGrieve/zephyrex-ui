// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { GithubButton } from './github-button';

describe('Vengeance UI/GithubButton (vendored, unmodified)', () => {
  it('links to the Vengeance repository in a new tab', () => {
    render(<GithubButton />);
    const link = screen.getByRole('link');
    expect(link).toHaveAttribute('href', 'https://github.com/Ashutoshx11/VengeanceUI');
    expect(link).toHaveAttribute('target', '_blank');
  });

  it('overlays a labelled button carrying the GitHub mark', () => {
    render(<GithubButton />);
    const button = screen.getByRole('button', { name: 'Get Started' });
    expect(button).toHaveAttribute('type', 'button');
    expect(button.querySelector('svg')).toBeInTheDocument();
  });

  it('renders the liquid glow twice (halo and face) and survives a hover cycle', () => {
    const { container } = render(<GithubButton />);
    // two Liquid fills of seven gradient layers each, plus the GitHub icon
    expect(container.querySelectorAll('radialGradient')).toHaveLength(14);
    const button = screen.getByRole('button', { name: 'Get Started' });
    fireEvent.mouseEnter(button);
    fireEvent.mouseLeave(button);
    expect(container.querySelectorAll('radialGradient')).toHaveLength(14);
  });
});
