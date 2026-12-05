// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { CosmicButton } from './cosmic-button';

describe('Cult UI/CosmicButton (vendored, unmodified)', () => {
  it('renders an external link with safe defaults and placeholder text', () => {
    render(<CosmicButton />);
    const link = screen.getByRole('link', { name: 'Placeholder text' });
    expect(link).toHaveAttribute('href', 'https://aisdkagents.com');
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it('keeps caller href, target, rel and class', () => {
    render(
      <CosmicButton href='/about' target='_self' rel='me' className='w-full'>
        About
      </CosmicButton>,
    );
    const link = screen.getByRole('link', { name: 'About' });
    expect(link).toHaveAttribute('href', '/about');
    expect(link).toHaveAttribute('target', '_self');
    expect(link).toHaveAttribute('rel', 'me');
    expect(link).toHaveClass('w-full', 'group/cosmic');
  });

  it('renders a real button with as="button"', () => {
    const onClick = vi.fn();
    render(
      <CosmicButton as='button' type='submit' onClick={onClick}>
        Send
      </CosmicButton>,
    );
    const button = screen.getByRole('button', { name: 'Send' });
    expect(button).toHaveAttribute('type', 'submit');
    expect(button).not.toHaveAttribute('href');
    fireEvent.click(button);
    expect(onClick).toHaveBeenCalledOnce();
  });
});
