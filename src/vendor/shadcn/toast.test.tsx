// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Toast, ToastAction, ToastClose, ToastDescription, ToastProvider, ToastTitle, ToastViewport } from './toast';

describe('shadcn/Toast (vendored, unmodified)', () => {
  it('shows title, description and an action, and closes', async () => {
    const onOpenChange = vi.fn();
    render(
      <ToastProvider>
        <Toast open onOpenChange={onOpenChange}>
          <ToastTitle>Saved</ToastTitle>
          <ToastDescription>All changes stored.</ToastDescription>
          <ToastAction altText='Undo'>Undo</ToastAction>
          <ToastClose />
        </Toast>
        <ToastViewport />
      </ToastProvider>,
    );
    expect(screen.getByText('Saved')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Undo' })).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: '' }));
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });

  it('applies the destructive variant', () => {
    render(
      <ToastProvider>
        <Toast open variant='destructive'>
          <ToastTitle>Failed</ToastTitle>
        </Toast>
        <ToastViewport />
      </ToastProvider>,
    );
    expect(screen.getByText('Failed').closest('li')).toHaveClass('destructive');
  });
});
