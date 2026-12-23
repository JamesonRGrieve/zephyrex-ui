// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import SocialFlipButton from './social-flip-button';

describe('Vengeance UI/SocialFlipButton (vendored, unmodified)', () => {
  it('spells CONTACT with seven external links by default', () => {
    render(<SocialFlipButton />);
    const links = screen.getAllByRole('link');
    expect(links).toHaveLength(7);
    expect(links[0]).toHaveAttribute('target', '_blank');
    expect(links[0]).toHaveAttribute('rel', 'noopener noreferrer');
    // each tile's front face carries one letter; the back face holds only an icon
    expect(links.map((link) => link.textContent).join('')).toBe('CONTACT');
  });

  it('renders custom items, as clickable tiles when they have no href', () => {
    const onClick = vi.fn();
    render(
      <SocialFlipButton
        items={[
          { letter: 'H', icon: <span>gh</span>, label: 'Home', href: '/' },
          { letter: 'M', icon: <span>@</span>, label: 'Mail', onClick },
        ]}
        className='gap-0'
        itemClassName='size-12'
        frontClassName='bg-primary'
        backClassName='bg-accent'
      />,
    );
    expect(screen.getAllByRole('link')).toHaveLength(1);
    const mail = screen.getByText('M').closest('.size-12') as HTMLElement;
    expect(mail.tagName).toBe('DIV');
    fireEvent.click(mail);
    expect(onClick).toHaveBeenCalledTimes(1);
    expect(screen.getByText('M')).toHaveClass('bg-primary');
    expect(screen.getByText('@').parentElement).toHaveClass('bg-accent');
  });

  it('shows the hovered tile label as a tooltip while the group is hovered', async () => {
    render(
      <SocialFlipButton
        items={[
          { letter: 'G', icon: <span>gh</span>, label: 'Github', href: '#' },
          { letter: 'X', icon: <span>x</span>, label: 'Twitter', href: '#' },
        ]}
      />,
    );
    const [github, twitter] = screen.getAllByRole('link') as [HTMLElement, HTMLElement];
    const group = github.parentElement as HTMLElement;
    fireEvent.mouseEnter(group);
    fireEvent.mouseEnter(github);
    expect(screen.getByText('Github')).toBeInTheDocument();
    fireEvent.mouseLeave(github);
    fireEvent.mouseEnter(twitter);
    expect(screen.getByText('Twitter')).toBeInTheDocument();
    await waitFor(() => expect(screen.queryByText('Github')).not.toBeInTheDocument());
    fireEvent.mouseLeave(group);
    await waitFor(() => expect(screen.queryByText('Twitter')).not.toBeInTheDocument());
  });
});
