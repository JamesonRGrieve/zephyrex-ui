// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { CopyButton, copyToClipboardWithMeta } from './copy-button';

describe('Cult UI/CopyButton (vendored, unmodified)', () => {
  afterEach(() => vi.restoreAllMocks());

  it('copies through the clipboard API and resets after two seconds', async () => {
    const writeText = vi.spyOn(navigator.clipboard, 'writeText').mockResolvedValue(undefined);
    render(<CopyButton value='npm i' />);
    const button = screen.getByRole('button', { name: 'Copy to clipboard' });
    expect(button).toHaveAttribute('data-slot', 'copy-button');
    expect(button).toHaveClass('rounded-xl');
    fireEvent.click(button);
    await waitFor(() => expect(screen.getByRole('button', { name: 'Copied to clipboard' })).toHaveAttribute('data-copied', 'true'));
    expect(writeText).toHaveBeenCalledWith('npm i');
    expect(screen.getByText('Copied')).toHaveAttribute('aria-live', 'polite');
    await waitFor(() => expect(screen.getByRole('button', { name: 'Copy to clipboard' })).toHaveAttribute('data-copied', 'false'), {
      timeout: 3000,
    });
  });

  it('uses the overlay layout', () => {
    render(<CopyButton value='x' layout='overlay' />);
    expect(screen.getByRole('button')).toHaveClass('absolute', 'top-3', 'right-2');
  });

  it('falls back to execCommand when the clipboard API rejects', async () => {
    vi.spyOn(navigator.clipboard, 'writeText').mockRejectedValue(new Error('denied'));
    const exec = vi.fn(() => true);
    Object.defineProperty(document, 'execCommand', { value: exec, configurable: true });
    await expect(copyToClipboardWithMeta('fallback')).resolves.toBe(true);
    expect(exec).toHaveBeenCalledWith('copy');
    expect(document.querySelector('textarea')).toBeNull();
  });

  it('reports failure for an empty value or a failed fallback', async () => {
    await expect(copyToClipboardWithMeta('')).resolves.toBe(false);
    vi.spyOn(navigator.clipboard, 'writeText').mockRejectedValue(new Error('denied'));
    Object.defineProperty(document, 'execCommand', {
      value: () => {
        throw new Error('nope');
      },
      configurable: true,
    });
    await expect(copyToClipboardWithMeta('x')).resolves.toBe(false);
  });
});
