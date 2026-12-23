// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import type { ComponentProps } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { double } from '../../../tests/vendor-stubs';
import { ComicText } from './comic-text';

describe('Magic UI/ComicText (vendored, unmodified)', () => {
  it('renders its string content', () => {
    render(<ComicText>KAPOW</ComicText>);
    expect(screen.getByText('KAPOW')).toBeInTheDocument();
  });

  it('derives the font size (in rem) from the fontSize prop', () => {
    render(<ComicText fontSize={8}>x</ComicText>);
    const el = screen.getByText('x');
    expect(el.style.fontSize).toBe('8rem');
  });

  it('merges a custom className onto the root', () => {
    render(<ComicText className='comic-x'>x</ComicText>);
    expect(screen.getByText('x')).toHaveClass('comic-x');
    expect(screen.getByText('x')).toHaveClass('select-none');
  });

  it('throws when children is not a string', () => {
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {});
    const notAString = double<ComponentProps<typeof ComicText>>({ children: 42 });
    expect(() => render(<ComicText {...notAString} />)).toThrow('children must be a string');
    spy.mockRestore();
  });
});
