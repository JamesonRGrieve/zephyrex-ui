// SPDX-License-Identifier: AGPL-3.0-or-later
import { act, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { toast } from './hooks/use-toast';
import { Toaster } from './toaster';

describe('shadcn/Toaster (vendored, unmodified)', () => {
  it('renders toasts raised through the toast() helper', () => {
    render(<Toaster />);
    act(() => {
      toast({ title: 'Profile saved', description: 'Just now' });
    });
    expect(screen.getByText('Profile saved')).toBeInTheDocument();
    expect(screen.getByText('Just now')).toBeInTheDocument();
  });
});
