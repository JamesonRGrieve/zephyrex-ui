// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Button } from './stateful-button';

describe('Aceternity/StatefulButton (vendored, unmodified)', () => {
  it('awaits its async onClick', async () => {
    const onClick = vi.fn().mockResolvedValue(undefined);
    render(<Button onClick={onClick}>Send</Button>);
    await userEvent.click(screen.getByRole('button', { name: 'Send' }));
    expect(onClick).toHaveBeenCalledOnce();
  });
});
