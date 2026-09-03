// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { MorphingPopover, MorphingPopoverContent, MorphingPopoverTrigger } from './morphing-popover';

function Basic({ defaultOpen = false }: { defaultOpen?: boolean }) {
  return (
    <MorphingPopover defaultOpen={defaultOpen}>
      <MorphingPopoverTrigger>More</MorphingPopoverTrigger>
      <MorphingPopoverContent>
        <div>Popover body</div>
      </MorphingPopoverContent>
    </MorphingPopover>
  );
}

describe('Motion Primitives/MorphingPopover (vendored, unmodified)', () => {
  it('keeps content closed until the trigger is activated', () => {
    render(<Basic />);
    expect(screen.getByRole('button', { name: 'More' })).toBeInTheDocument();
    expect(screen.queryByText('Popover body')).not.toBeInTheDocument();
  });

  it('opens the popover on trigger click', () => {
    render(<Basic />);
    fireEvent.click(screen.getByRole('button', { name: 'More' }));
    expect(screen.getByText('Popover body')).toBeInTheDocument();
  });

  it('exposes the open content as an accessible dialog', () => {
    render(<Basic defaultOpen />);
    const content = document.querySelector('[role="dialog"]') as HTMLElement;
    expect(content).toBeTruthy();
    expect(content).toHaveAttribute('aria-modal', 'true');
    expect(content).toHaveTextContent('Popover body');
  });
});
