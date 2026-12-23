// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { FlipFadeText } from './flip-fade-text';

const word = (container: HTMLElement) => container.querySelector('[style*="perspective"]')?.textContent;

describe('Vengeance UI/FlipFadeText (vendored, unmodified)', () => {
  it('starts on the first default word, one span per letter', () => {
    const { container } = render(<FlipFadeText />);
    expect(word(container)).toBe('LOADING');
    expect(container.querySelectorAll('[style*="perspective"] span')).toHaveLength(7);
  });

  it('cycles through the words and wraps around', async () => {
    const { container } = render(<FlipFadeText words={['ONE', 'TWO']} interval={40} letterDuration={0.01} />);
    expect(word(container)).toBe('ONE');
    await waitFor(() => expect(word(container)).toBe('TWO'));
    await waitFor(() => expect(word(container)).toBe('ONE'));
  });

  it('applies the container and text classes', () => {
    const { container } = render(<FlipFadeText className='h-40' textClassName='text-primary' />);
    expect(container.firstElementChild).toHaveClass('h-40');
    expect(container.querySelector('.text-primary')?.textContent).toBe('LOADING');
  });

  it('stops its timer on unmount', () => {
    const clear = vi.spyOn(globalThis, 'clearInterval');
    const { unmount } = render(<FlipFadeText />);
    unmount();
    expect(clear).toHaveBeenCalled();
    clear.mockRestore();
  });
});
