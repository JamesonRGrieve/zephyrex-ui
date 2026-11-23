// SPDX-License-Identifier: AGPL-3.0-or-later
import { act, render, screen } from '@testing-library/react';
import { toast } from 'sonner';
import { describe, expect, it } from 'vitest';
import { Toaster } from './sonner';

describe('shadcn/Sonner (vendored, unmodified)', () => {
  it('renders a notifications region and shows a toast', async () => {
    render(<Toaster />);
    expect(screen.getByRole('region', { name: /notifications/i })).toBeInTheDocument();
    act(() => {
      toast('Saved');
    });
    expect(await screen.findByText('Saved')).toBeInTheDocument();
  });
});
