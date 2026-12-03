// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ImagesBadge } from './images-badge';

describe('Aceternity/ImagesBadge (vendored, unmodified)', () => {
  it('renders the text and one preview per image', () => {
    render(<ImagesBadge text='Builders' images={['a.png', 'b.png']} />);
    expect(screen.getByText('Builders')).toBeInTheDocument();
    expect(screen.getByAltText('Preview 1')).toHaveAttribute('src', 'a.png');
    expect(screen.getByAltText('Preview 2')).toHaveAttribute('src', 'b.png');
    expect(screen.queryByRole('link')).not.toBeInTheDocument();
  });

  it('becomes a link when given an href and survives hover', () => {
    render(<ImagesBadge text='Builders' images={['a.png']} href='https://example.com' target='_blank' />);
    const link = screen.getByRole('link');
    expect(link).toHaveAttribute('href', 'https://example.com');
    expect(link).toHaveAttribute('target', '_blank');
    expect(() => {
      fireEvent.mouseEnter(link);
      fireEvent.mouseLeave(link);
    }).not.toThrow();
  });
});
