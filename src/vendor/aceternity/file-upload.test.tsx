// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { FileUpload } from './file-upload';

describe('Aceternity/FileUpload (vendored, unmodified)', () => {
  // userEvent.upload can pass 5 s on an overcommitted runner lane (gate at 3aab45c, 2026-12-23).
  it('reports chosen files and lists them', { timeout: 30_000 }, async () => {
    const onChange = vi.fn();
    const { container } = render(<FileUpload onChange={onChange} />);
    const input = container.querySelector('input[type="file"]') as HTMLInputElement;
    const file = new File(['hello'], 'notes.txt', { type: 'text/plain' });
    await userEvent.upload(input, file);
    expect(onChange).toHaveBeenCalledWith([file]);
    expect(screen.getByText('notes.txt')).toBeInTheDocument();
  });
});
