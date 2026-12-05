// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { describe, expect, it } from 'vitest';
import { OrganicButton } from './organic-button';

describe('Cult UI/OrganicButton (vendored, unmodified)', () => {
  it('renders an internal link in the same tab with the default arrow icon', () => {
    const ref = createRef<HTMLAnchorElement>();
    const { container } = render(<OrganicButton ref={ref} label='Start' href='/start' />);
    const link = screen.getByRole('link', { name: 'Start' });
    expect(ref.current).toBe(link);
    expect(link).toHaveAttribute('target', '_self');
    expect(link).not.toHaveAttribute('rel');
    expect(link).toHaveClass('min-w-[10.5rem]');
    expect(link.querySelector('svg.lucide-arrow-up-right')).not.toBeNull();
    expect(link.querySelectorAll('svg[aria-hidden="true"]').length).toBeGreaterThanOrEqual(4);
    expect(container.firstElementChild).toHaveClass('h-11', '[--organic-duration:400ms]');
  });

  it('opens external links safely in a new tab', () => {
    render(<OrganicButton label='Docs' href='https://example.com' />);
    const link = screen.getByRole('link', { name: 'Docs' });
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it('keeps explicit target and rel, and applies size, colour and speed', () => {
    const { container } = render(
      <OrganicButton label='Go' href='//cdn.example.com' target='_top' rel='nofollow' size='lg' variantColor='dither' animationSpeed='slow' icon={<span>*</span>} />,
    );
    const link = screen.getByRole('link', { name: /Go/ });
    expect(link).toHaveAttribute('target', '_top');
    expect(link).toHaveAttribute('rel', 'nofollow');
    expect(link).toHaveClass('min-w-[12rem]');
    expect(screen.getByText('*')).toBeInTheDocument();
    expect(container.firstElementChild).toHaveClass('h-14', '[--organic-surface:#301c2a]', '[--organic-duration:500ms]');
  });
});
