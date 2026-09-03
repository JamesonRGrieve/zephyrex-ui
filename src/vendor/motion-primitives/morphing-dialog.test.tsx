// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import {
  MorphingDialog,
  MorphingDialogContainer,
  MorphingDialogContent,
  MorphingDialogTitle,
  MorphingDialogTrigger,
} from './morphing-dialog';

function Basic() {
  return (
    <MorphingDialog>
      <MorphingDialogTrigger>
        <span>Open card</span>
      </MorphingDialogTrigger>
      <MorphingDialogContainer>
        <MorphingDialogContent>
          <MorphingDialogTitle>Expanded card</MorphingDialogTitle>
        </MorphingDialogContent>
      </MorphingDialogContainer>
    </MorphingDialog>
  );
}

describe('Motion Primitives/MorphingDialog (vendored, unmodified)', () => {
  it('renders a collapsed trigger with dialog affordances', () => {
    render(<Basic />);
    const trigger = screen.getByRole('button', { name: /Open dialog/ });
    expect(trigger).toHaveAttribute('aria-haspopup', 'dialog');
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByText('Expanded card')).not.toBeInTheDocument();
  });

  it('opens the portalled content when the trigger is clicked', () => {
    render(<Basic />);
    fireEvent.click(screen.getByRole('button', { name: /Open dialog/ }));
    expect(screen.getByText('Expanded card')).toBeInTheDocument();
    expect(document.querySelector('[role="dialog"]')).toHaveAttribute('aria-modal', 'true');
  });

  it('reflects the open state on the trigger', () => {
    render(<Basic />);
    const trigger = screen.getByRole('button', { name: /Open dialog/ });
    fireEvent.click(trigger);
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
  });
});
