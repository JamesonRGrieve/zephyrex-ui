// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { TextureButton } from './texture-button';

describe('Cult UI/TextureButton (vendored, unmodified)', () => {
  it('renders a button with its children', () => {
    render(<TextureButton>Press</TextureButton>);
    expect(screen.getByRole('button', { name: 'Press' })).toBeInTheDocument();
  });

  it('fires onClick', () => {
    const onClick = vi.fn();
    render(<TextureButton onClick={onClick}>Hit</TextureButton>);
    fireEvent.click(screen.getByRole('button', { name: 'Hit' }));
    expect(onClick).toHaveBeenCalledOnce();
  });

  it('renders as its child when asChild is set', () => {
    render(
      <TextureButton asChild>
        <a href='/next'>Link</a>
      </TextureButton>,
    );
    const link = screen.getByRole('link', { name: 'Link' });
    expect(link).toHaveAttribute('href', '/next');
    expect(screen.queryByRole('button')).toBeNull();
  });

  it('merges a custom className onto the outer element', () => {
    render(<TextureButton className='w-40'>Wide</TextureButton>);
    expect(screen.getByRole('button', { name: 'Wide' })).toHaveClass('w-40');
  });
});
